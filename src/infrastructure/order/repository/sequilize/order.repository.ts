import Order from "../../../../domain/checkout/entity/order";
import OrderItem from "../../../../domain/checkout/entity/order_item";
import OrderRepositoryInterface from "../../../../domain/checkout/repository/order-repository.interface";
import OrderItemModel from "./order-item.model";
import OrderModel from "./order.model";

export default class OrderRepository implements OrderRepositoryInterface {
  async create(entity: Order): Promise<void> {
    await OrderModel.sequelize.transaction(async (transaction) => {
      await OrderModel.create(
        {
          id: entity.id,
          customer_id: entity.customerId,
          total: entity.total(),
          items: entity.items.map((item) => this.toItemRecord(item, entity.id)),
        },
        { include: [OrderItemModel], transaction }
      );
    });
  }

  async update(entity: Order): Promise<void> {
    await OrderModel.sequelize.transaction(async (transaction) => {
      const [updated] = await OrderModel.update(
        { customer_id: entity.customerId, total: entity.total() },
        { where: { id: entity.id }, transaction }
      );

      if (updated === 0) {
        throw new Error("Order not found");
      }

      await OrderItemModel.destroy({
        where: { order_id: entity.id },
        transaction,
      });
      await OrderItemModel.bulkCreate(
        entity.items.map((item) => this.toItemRecord(item, entity.id)),
        { transaction }
      );
    });
  }

  async find(id: string): Promise<Order> {
    const order = await OrderModel.findByPk(id, { include: [OrderItemModel] });
    if (!order) {
      throw new Error("Order not found");
    }
    return this.toEntity(order);
  }

  async findAll(): Promise<Order[]> {
    const orders = await OrderModel.findAll({ include: [OrderItemModel] });
    return orders.map((order) => this.toEntity(order));
  }

  private toItemRecord(item: OrderItem, orderId: string) {
    return {
      id: item.id,
      name: item.name,
      price: item.price,
      product_id: item.productId,
      quantity: item.quantity,
      order_id: orderId,
    };
  }

  private toEntity(order: OrderModel): Order {
    const items = order.items.map(
      (item) => new OrderItem(item.id, item.name, item.price, item.product_id, item.quantity)
    );
    return new Order(order.id, order.customer_id, items);
  }
}
