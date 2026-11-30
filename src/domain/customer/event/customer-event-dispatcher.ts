import EventDispatcher from "../../@shared/event/event-dispatcher";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import CustomerCreatedEvent from "./customer-created.event";
import EnviaConsoleLog1Handler from "./handler/envia-console-log1.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log2.handler";
import EnviaConsoleLogHandler from "./handler/envia-console-log.handler";

const customerEventDispatcher = new EventDispatcher();
customerEventDispatcher.register(CustomerCreatedEvent.name, new EnviaConsoleLog1Handler());
customerEventDispatcher.register(CustomerCreatedEvent.name, new EnviaConsoleLog2Handler());
customerEventDispatcher.register(CustomerAddressChangedEvent.name, new EnviaConsoleLogHandler());

export default customerEventDispatcher;
