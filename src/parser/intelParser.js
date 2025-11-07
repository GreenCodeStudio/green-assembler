import {EmptyLine} from "../instructions/emptyLine";
import {UnknownInstruction} from "../instructions/unknownInstruction";
import {NamedSymbol} from "../values/namedSymbol";

export class IntelParser {
    constructor(mnemonics, registers) {
        this.mnemonics = mnemonics;
        this.registers = registers;
    }

    parse(code) {
        const lines = code.split('\n');
        return lines.map(line => this.parseLine(line))
    }

    parseLine(line) {
        line = line.trim();
        if (line === '') return new EmptyLine();
        const labelGroup = /^[^\[\],]+:/.exec(line);
        const label = labelGroup ? labelGroup : null;
        if (label) {
            line = line.slice(label.length).trim();
        }
        const commentIndex = line.indexOf(';');
        let comment;
        if (commentIndex >= 0) {
            comment = line.substring(commentIndex);
            line = line.slice(0, commentIndex).trim();

        }
        line = line.trim();
        const mnemonicGroup = /^\S+/.exec(line);
        const mnemonic = mnemonicGroup ? mnemonicGroup[0] : null;
        let ret;
        if (mnemonic) {
            const params = line
                .substring(mnemonic.length)
                .split(',')
                .map(p => p.trim())
                .filter(p => p)
                .map(p => this.parseParameter(p));
            const instructionClass = this.mnemonics[mnemonic];
            if (instructionClass) {
                ret = new instructionClass(null, ...params);
            } else {
                ret = new UnknownInstruction(mnemonic, null, ...params);
            }
        } else {
            ret = new EmptyLine();
        }
        ret.label = label;
        ret.comment = comment;

        return ret;
    }

    parseParameter(p) {
        if (this.registers[p]) {
            return this.registers[p];
        } else {
            return new NamedSymbol(p)
        }
    }
}
