import {AbstractInstruction} from "./abstractInstruction";

export class UnknownInstruction  extends AbstractInstruction {
    constructor(mnemonic, valueSize, ...params) {
        super();
        this.mnemonic = mnemonic;
        this.valueSize = valueSize;
        this.params = params;
    }
}
