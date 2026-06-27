import type { Guest } from "@/types";

export const guests = [
  {
    guestId: "ivan-ivanov",
    fullName: "Иван Иванов",
    phone: "+7 777 000 00 00"
  },
  {
    guestId: "maria-petrova",
    fullName: "Мария Петрова",
    phone: "+7 777 111 00 00"
  },
  {
    guestId: "aigerim-sultanova",
    fullName: "Айгерим Султанова",
    phone: "+7 777 222 00 00"
  }
] satisfies readonly Guest[];
