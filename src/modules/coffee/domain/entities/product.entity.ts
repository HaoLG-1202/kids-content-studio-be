export type ProductProps = {
  id: string
  productCode: string
  productName: string
  productPrice: number
  productNote: string
  productCupVolume: number
  productCategory: string
  productStatus: string
  productImage: string
  productCreatedAt: Date
  productUpdatedAt: Date
}

export class Product {
  readonly id: string
  readonly productCode: string
  readonly productName: string
  readonly productPrice: number
  readonly productNote: string
  readonly productCupVolume: number
  readonly productCategory: string
  readonly productStatus: string
  readonly productImage: string
  readonly productCreatedAt: Date
  readonly productUpdatedAt: Date

  constructor(props: ProductProps) {
    this.id = props.id
    this.productCode = props.productCode
    this.productName = props.productName
    this.productPrice = props.productPrice
    this.productNote = props.productNote
    this.productCupVolume = props.productCupVolume
    this.productCategory = props.productCategory
    this.productStatus = props.productStatus
    this.productImage = props.productImage
    this.productCreatedAt = props.productCreatedAt
    this.productUpdatedAt = props.productUpdatedAt
  }
}
