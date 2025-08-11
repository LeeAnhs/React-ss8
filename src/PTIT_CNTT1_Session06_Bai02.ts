abstract class Job {
    type: string;
    constructor(type: string) {
        this.type = type;
    }
    printType(): void {
        console.log(`Job type: ${this.type}`);
    }
    abstract calculateSalary(): number;
}

class ParttimeJob extends Job {
    workingHours: number;
    constructor(workingHours: number) {
        super("Part time");
        this.workingHours = workingHours;
    }
    calculateSalary(): number {
        return 30000 * this.workingHours;
    }
}

class FulltimeJob extends Job {
    constructor() {
        super("Full time");
    }
    calculateSalary(): number {
        return 10000000;
    }
}
const parttimeJob = new ParttimeJob(120);
const fulltimeJob = new FulltimeJob();
parttimeJob.printType();
console.log(`${parttimeJob.calculateSalary().toLocaleString()} VND`);
fulltimeJob.printType();
console.log(`${fulltimeJob.calculateSalary().toLocaleString()} VND`);