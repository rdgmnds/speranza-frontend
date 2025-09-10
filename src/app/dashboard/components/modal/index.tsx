"use client"

import styles from './styles.module.scss';
import  { OrderContext } from '@/providers/order';
import { calculateTotalOrder } from '@/lib/helper';

import { X } from 'lucide-react';
import { use } from 'react';

export function ModalOrder(){
    const { onRequestClose, order, finishOrder } = use(OrderContext);


    return(
        <dialog className={styles.dialogContainer}>
            <section className={styles.dialogContent}>
                <button onClick={onRequestClose} className={styles.dialogClose}>
                    <X size={40} color='#FF3f4b' />
                </button>

                <article className={styles.container}>
                    <h2>Detalhes do pedido</h2>

                    <span className={styles.table}>
                        Mesa <b>{order[0].order.table}</b>
                    </span>

                    {order.map( item => (
                    <section className={styles.item} key={item.id}>
                        <span>{item.amount} und. - <b>{item.product.name} - Total: R$ {parseFloat(item.product.price) * item.amount}</b></span>
                        <span className={styles.description}>{item.product.description}</span>
                    </section>
                    ))}

                    <h3 className={styles.totalOrder}>Valor total: R${calculateTotalOrder(order)}</h3>

                    <button onClick={() => finishOrder(order[0].order_id)} className={styles.buttonFinish}>
                        Concluir pedido
                    </button>
                </article>

            </section>
        </dialog>
    )
}