import EventInterface from "../../@shared/event/event.interface";

export default class CustomerCreatedEvent implements EventInterface {
    dataTimeOccurred: Date;
    constructor(public readonly eventData: { id: string; name: string }) {
        this.dataTimeOccurred = new Date();
    }
}
