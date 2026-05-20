export {}; // Ensures the file is treated as a module and avoids conflicts.

declare global {
    type Id = number;

    interface User {
        id: Id;
        firstName: string;
        lastName: string;
        nick: string;
        avatarUrl: string;
        balance: number;
        barcode?: string;
    }

    interface Group {
        id: Id;
        prettyName: string;
        avatarUrl: string;
    }

    interface Item {
        id: Id;
        addedTime: number;
        icon: string;
        displayName: string;
        prices: Price[];
        timesPurchased: number;
        visible: boolean;
        favorite: boolean;
        stock: number;
    }

    interface Price {
        price: number;
        displayName: string;
    }
}
