
export interface IProductType {
  id: number
  page?: number
  imageUrl: string
  title: string
  author: string
  timeReading?: number
  description?: string
  price: number
  rating?: IRateing
}

export interface IRateing {
  rate: number
  count: number
}
