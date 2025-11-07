import {AbstractInstruction} from "../../abstractInstruction";

export class Add extends AbstractInstruction {
    constructor(valueSize, destination, source) {
        super();
        this.destination = destination;
        this.source = source;
    }
}
