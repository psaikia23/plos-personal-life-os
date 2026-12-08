import {FinanceEntry,Goal,Habit,Task} from "./types";
export const initialTasks:Task[]=[
{id:"t1",title:"Complete weekly sports operations report",category:"Professional",priority:"High",status:"In progress",dueDate:"2026-12-08"},
{id:"t2",title:"Review fitness assessment data",category:"Professional",priority:"Critical",status:"Not started",dueDate:"2026-12-08"},
{id:"t3",title:"Plan strength session",category:"Health",priority:"Medium",status:"Completed",dueDate:"2026-12-08"},
{id:"t4",title:"Review monthly household budget",category:"Finance",priority:"Medium",status:"Not started",dueDate:"2026-12-10"},
{id:"t5",title:"Update Sentinel Sports project milestones",category:"Business",priority:"Low",status:"Not started",dueDate:"2026-12-12"}];
export const initialHabits:Habit[]=[{id:"h1",name:"Walk 5,000+ steps",done:true,category:"Health"},{id:"h2",name:"Read for 20 minutes",done:false,category:"Development"},{id:"h3",name:"Plan tomorrow",done:false,category:"Productivity"},{id:"h4",name:"Drink enough water",done:true,category:"Health"}];
export const initialFinance:FinanceEntry[]=[{id:"f1",title:"Monthly salary",amount:135000,kind:"Income",date:"2026-12-01"},{id:"f2",title:"Housing",amount:22000,kind:"Expense",date:"2026-12-02"},{id:"f3",title:"Household essentials",amount:25000,kind:"Expense",date:"2026-12-03"},{id:"f4",title:"EMI",amount:10000,kind:"Expense",date:"2026-12-04"}];
export const initialGoals:Goal[]=[{id:"g1",title:"Build a sustainable coaching business",area:"Business",progress:35,target:"Dec 2027"},{id:"g2",title:"Improve health and fitness consistency",area:"Health",progress:48,target:"Jun 2027"},{id:"g3",title:"Strengthen long-term financial position",area:"Finance",progress:22,target:"Dec 2030"}];
