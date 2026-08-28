import React from 'react'
import './InventoryPanel.css'
import ScannerComponent from '@/components/scannerComponent/ScannerComponent'
import placeholderItemIcon from '@/assets/placeholder-item.svg'

import { useInventoryContext } from '@/contexts/InventoryContext'
import { useCartContext } from '@/contexts/CartContext'
import Barcode from 'react-barcode'

const InventoryPanel: React.FC = () => {
    const { products } = useInventoryContext();
    const { addItemToCart } = useCartContext();

    return (
        <div className='inventory-panel panel'>
            <ScannerComponent />

            <ul className=''>
                {products.map(item => (
                    <li key={item.id} onClick={() => addItemToCart(item)}>
                        <div className='item-icon icon'>
                            <img src={item.icon !== "" ? item.icon : placeholderItemIcon} alt={item.name} height={20} />
                        </div>
                        <p>{item.name}</p>

                        {item.externalId && (
                            <Barcode
                                value={item.externalId}
                                format="CODE128"
                                className="barcode"
                                background="transparent"
                                lineColor="white"
                                height={40}
                                width={4}
                            />
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default InventoryPanel
