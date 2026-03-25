export interface Waitlist {    
    email: string     
}

export type AddWaitlistResult =
  | { success: true; data: Waitlist }
  | { success: false; error: string };