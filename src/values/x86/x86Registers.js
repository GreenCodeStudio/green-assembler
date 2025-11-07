import {Register} from "../register";

export const x86Registers = {
    rax: new Register('r0', 64),
    eax: new Register('r0', 32),
    ax: new Register('r0', 16),
    al: new Register('r0', 8),
    ah: new Register('r0', 8, 8),

    rbx: new Register('r1', 64),
    ebx: new Register('r1', 32),
    bx: new Register('r1', 16),
    bl: new Register('r1', 8),
    bh: new Register('r1', 8, 8),

    rcx: new Register('r2', 64),
    ecx: new Register('r2', 32),
    cx: new Register('r2', 16),
    cl: new Register('r2', 8),
    ch: new Register('r2', 8, 8),

    rdx: new Register('r3', 64),
    edx: new Register('r3', 32),
    dx: new Register('r3', 16),
    dl: new Register('r3', 8),
    dh: new Register('r3', 8, 8),

    rsi: new Register('r4', 64),
    esi: new Register('r4', 32),
    si: new Register('r4', 16),
    sil: new Register('r4', 8),
    rdi: new Register('r5', 64),
    edi: new Register('r5', 32),
    di: new Register('r5', 16),
    dil: new Register('r5', 8),

    rsp: new Register('r6', 64),
    esp: new Register('r6', 32),
    sp: new Register('r6', 16),
    spl: new Register('r6', 8),

    rbp: new Register('r7', 64),
    ebp: new Register('r7', 32),
    bp: new Register('r7', 16),
    bpl: new Register('r7', 8),

    r8: new Register('r8', 64),
    r8d: new Register('r8', 32),
    r8w: new Register('r8', 16),
    r8b: new Register('r8', 8),

    r9: new Register('r9', 64),
    r9d: new Register('r9', 32),
    r9w: new Register('r9', 16),
    r9b: new Register('r9', 8),

    r10: new Register('r10', 64),
    r10d: new Register('r10', 32),
    r10w: new Register('r10', 16),
    r10b: new Register('r10', 8),

    r11: new Register('r11', 64),
    r11d: new Register('r11', 32),
    r11w: new Register('r11', 16),
    r11b: new Register('r11', 8),

    r12: new Register('r12', 64),
    r12d: new Register('r12', 32),
    r12w: new Register('r12', 16),
    r12b: new Register('r12', 8),

    r13: new Register('r13', 64),
    r13d: new Register('r13', 32),
    r13w: new Register('r13', 16),
    r13b: new Register('r13', 8),

    r14: new Register('r14', 64),
    r14d: new Register('r14', 32),
    r14w: new Register('r14', 16),
    r14b: new Register('r14', 8),

    r15: new Register('r15', 64),
    r15d: new Register('r15', 32),
    r15w: new Register('r15', 16),
    r15b: new Register('r15', 8),
}
