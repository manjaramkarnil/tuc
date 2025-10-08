
export interface istd{
  LinkDin : string
   name : string
  city: string
  education: string
  email: string
  img: string
  lname: string
  lpa: string
  office: string
  position: string
  id: string
}

export interface IcousRespons {
  courses: Icours[]
}

export interface Icours {
  id: number
  title: string
  description: string
  image: string
  category: "Beginers" | "Advanced"
  duration: string
  rating: number
  author: string
}



