import Customer from "../entity/customer";
import CustomerFactory from "../factory/customer.factory";
import Address from "../value-object/address";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import CustomerCreatedEvent from "./customer-created.event";
import customerEventDispatcher from "./customer-event-dispatcher";

describe("Customer domain events", () => {
  let consoleLog: jest.SpyInstance;
  let notify: jest.SpyInstance;

  beforeEach(() => {
    consoleLog = jest.spyOn(console, "log").mockImplementation(() => {});
    notify = jest.spyOn(customerEventDispatcher, "notify");
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("publishes CustomerCreated and runs both subscribed handlers", () => {
    const customer = CustomerFactory.create("Ana");

    expect(notify).toHaveBeenCalledTimes(1);
    const [event] = notify.mock.calls[0];
    expect(event).toBeInstanceOf(CustomerCreatedEvent);
    expect(event.eventData).toEqual({ id: customer.id, name: "Ana" });
    expect(consoleLog).toHaveBeenCalledTimes(2);
    expect(consoleLog).toHaveBeenCalledWith("Esse é o primeiro console.log do evento: CustomerCreated");
    expect(consoleLog).toHaveBeenCalledWith("Esse é o segundo console.log do evento: CustomerCreated");
  });

  it("publishes the updated address and runs its subscribed handler", () => {
    const customer = CustomerFactory.createWithAddress(
      "Ana",
      new Address("Rua A", 10, "12345", "Recife")
    );
    const newAddress = new Address("Rua B", 20, "54321", "Natal");
    notify.mockClear();
    consoleLog.mockClear();

    customer.changeAddress(newAddress);

    expect(customer.Address).toBe(newAddress);
    expect(notify).toHaveBeenCalledTimes(1);
    const [event] = notify.mock.calls[0];
    expect(event).toBeInstanceOf(CustomerAddressChangedEvent);
    expect(event.eventData).toEqual({
      id: customer.id,
      name: "Ana",
      address: "Rua B, 20, 54321 Natal",
    });
    expect(consoleLog).toHaveBeenCalledTimes(1);
    expect(consoleLog).toHaveBeenCalledWith(
      `Endereço do cliente: ${customer.id}, Ana alterado para: Rua B, 20, 54321 Natal`
    );
  });

  it("restores a customer silently and publishes subsequent address changes", () => {
    const originalAddress = new Address("Rua A", 10, "12345", "Recife");
    const customer = new Customer("1", "Ana", originalAddress);
    expect(customer.Address).toBe(originalAddress);
    expect(notify).not.toHaveBeenCalled();
    expect(consoleLog).not.toHaveBeenCalled();

    customer.Address = new Address("Rua B", 20, "54321", "Natal");

    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify.mock.calls[0][0]).toBeInstanceOf(CustomerAddressChangedEvent);
  });

  it("rejects invalid customers before publishing an event", () => {
    expect(() => new Customer("1", "")).toThrow("Name is required");
    expect(notify).not.toHaveBeenCalled();
    expect(consoleLog).not.toHaveBeenCalled();
  });
});
