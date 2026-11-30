import EventInterface from "../../@shared/event/event.interface";

export default class CustomerAddressChangedEvent implements EventInterface {
    dataTimeOccurred: Date;
    constructor(public readonly eventData: { id: string; name: string; address: string }) {
        this.dataTimeOccurred = new Date();
    }
}
