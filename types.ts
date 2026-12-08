export type Priority="Critical"|"High"|"Medium"|"Low";
export type TaskStatus="Not started"|"In progress"|"Completed"|"On hold"|"Cancelled";
export type Task={id:string;title:string;category:string;priority:Priority;status:TaskStatus;dueDate:string};
export type Habit={id:string;name:string;done:boolean;category:string};
export type FinanceEntry={id:string;title:string;amount:number;kind:"Income"|"Expense";date:string};
export type Goal={id:string;title:string;area:string;progress:number;target:string};
