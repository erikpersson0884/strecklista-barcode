import mockBarCode from "../assets/mockbarcode.png"

export const mockItems: Item[] = [
    { id: 101, displayName: "Soda", icon: "", addedTime: Date.now(), prices: [{ price: 10, displayName: "10 SEK" }], timesPurchased: 0, visible: true, favorite: false, stock: 100 },
    { id: 102, displayName: "Chips", icon: "", addedTime: Date.now(), prices: [{ price: 15, displayName: "15 SEK" }], timesPurchased: 40, visible: true, favorite: false, stock: 50 },
    { id: 103, displayName: "Candy", icon: "", addedTime: Date.now(), prices: [{ price: 5, displayName: "5 SEK" }], timesPurchased: 30, visible: true, favorite: false, stock: 200 },
    { id: 104, displayName: "choclate", icon: "", addedTime: Date.now(), prices: [{ price: 15, displayName: "15 SEK" }], timesPurchased: 10, visible: true, favorite: false, stock: 200 },
]


export const mockUsers: User[] = [
    { id: 1, nick: "Jack", firstName: "Alice", lastName: "Smith", avatarUrl: "https://cdn-icons-png.flaticon.com/512/12225/12225935.png", balance: 0, barcode: mockBarCode },
    { id: 2, nick: "Le amigo muy grande y guapo que se llama Elanostro", firstName: "Bob", lastName: "Johnson", avatarUrl: "https://cdn-icons-png.flaticon.com/512/12225/12225935.png", balance: 0, barcode: mockBarCode },
    { id: 3, nick: "Daniel", firstName: "Charlie", lastName: "Brown", avatarUrl: "", balance: 0, barcode: mockBarCode },
    { id: 4, nick: "Teal'c", firstName: "Alice", lastName: "Smith", avatarUrl: "https://cdn-icons-png.flaticon.com/512/12225/12225935.png", balance: 0, barcode: mockBarCode },
    { id: 5, nick: "Sam", firstName: "Bob", lastName: "Johnson", avatarUrl: "https://cdn-icons-png.flaticon.com/512/12225/12225935.png", balance: 0, barcode: mockBarCode },
    { id: 6, nick: "O'Neil", firstName: "Charlie", lastName: "Brown", avatarUrl: "", balance: 0, barcode: mockBarCode },
    { id: 7, nick: "Apothes (bacode hater man)", firstName: "Bob", lastName: "Johnson", avatarUrl: "https://cdn-icons-png.flaticon.com/512/12225/12225935.png", balance: 0, barcode: undefined },
    { id: 8, nick: "Mister", firstName: "Charlie", lastName: "Brown", avatarUrl: "", balance: 0, barcode: mockBarCode },
]
