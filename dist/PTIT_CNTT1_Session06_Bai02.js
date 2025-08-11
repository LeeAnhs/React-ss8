"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Job type: ${this.type}`);
    }
}
class ParttimeJob extends Job {
    constructor(workingHours) {
        super("Part time");
        this.workingHours = workingHours;
    }
    calculateSalary() {
        return 30000 * this.workingHours;
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Full time");
    }
    calculateSalary() {
        return 10000000;
    }
}
const parttimeJob = new ParttimeJob(120);
const fulltimeJob = new FulltimeJob();
parttimeJob.printType();
console.log(`${parttimeJob.calculateSalary().toLocaleString()} VND`);
fulltimeJob.printType();
console.log(`${fulltimeJob.calculateSalary().toLocaleString()} VND`);
//# sourceMappingURL=PTIT_CNTT1_Session06_Bai02.js.map