import {EmptyLine} from "../instructions/emptyLine";
import {UnknownInstruction} from "../instructions/unknownInstruction";
import {NoOperation} from "../instructions/x86/base/nop";
import {Add} from "../instructions/x86/base/add";
import {Register} from "../values/register";
import {NamedSymbol} from "../values/namedSymbol";

export class GreenAssemblerSerializer {
    constructor(registers) {
        this.registers = registers;
    }
    serialize(instructions) {
        return instructions.map(i => this.serializeInstruction(i)).join('\n');
    }

    serializeInstruction(instruction) {
        let ret = '';
        if (instruction.label) {
            ret += instruction.label + ': ';
        }
        if (instruction instanceof EmptyLine) {
            //do nothing
        } else if (instruction instanceof UnknownInstruction) {
            ret += '//Unknown instruction ' + instruction.mnemonic;
        }else if(instruction instanceof NoOperation) {
            ret += '//no instruction';
        }else if(instruction instanceof Add) {
            ret += `${this.serializeParameter(instruction.destination)} += ${this.serializeParameter(instruction.source)}`;
        }else{
            ret+='not implemented!!!'
        }
        if (instruction.comment) {
            ret += '//' + instruction.comment;
        }
        return ret;
    }

    serializeParameter(x) {
        if(x instanceof Register){
            return Object.entries(this.registers).find(a=>a[1]===x)[0];
        }else if (x instanceof NamedSymbol){
            return x.name;
        }else if(!x){
            return '!not provided!  ';
        }else{
            return '!!not implemented!!';
        }
    }
}
