import {IntelParser} from "./parser/intelParser";
import {IntelMnemonics} from "./instructions/x86/intelMnemonics";
import {IntelSerializer} from "./serializer/intelSerializer";
import {x86Registers} from "./values/x86/x86Registers";
import {GreenAssemblerSerializer} from "./serializer/greenAssemblerSerializer";

document.querySelector('form').sourceCode.addEventListener('input', e => {
    const parser = new IntelParser(IntelMnemonics, x86Registers);
    const instructions = parser.parse(e.target.value);
    console.log(instructions);
    const intelSerializer=new IntelSerializer(x86Registers);
    const greenAssemblerSerializer=new GreenAssemblerSerializer(x86Registers);
    document.querySelector('pre.intel').textContent=intelSerializer.serialize(instructions)
    document.querySelector('pre.greenAssembler').textContent=greenAssemblerSerializer.serialize(instructions)
});
