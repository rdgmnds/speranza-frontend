"use client"

import styles from './styles.module.scss';
import { OrderProps } from '@/lib/order.type';
import { ModalOrder } from '../modal';
import { OrderContext } from '@/providers/order';

import { RefreshCw } from 'lucide-react';
import { use } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';


interface Props {
    orders: OrderProps[];
}


export default function Orders({ orders }: Props){
    const { isOpen, onRequestOpen } = use(OrderContext);
    const router = useRouter();

    // ABRE MODAL E BUSCA DETALHES DO PEDIDO NA API
    async function handleOpenModal(order_id: string){
        await onRequestOpen(order_id);      
    }

    // ATUALIZA O DASHBOARD
    function handleRefresh(){
        router.refresh();
        toast.success("Dashboard atualizado!");
    }


    return(
        <>
            <main className={styles.container}>

                <section className={styles.containerHeader}>
                    <h1>Pedidos</h1>
                    <button onClick={handleRefresh}>
                        <RefreshCw size={25} color="#3fffa3"/>
                    </button>
                </section>

                <section className={styles.listOrders}>
                    {orders.length === 0 && (
                        <span className={styles.listEmpty}>Não há pedidos em aberto no momento!</span>
                    )}

                    {orders.map((order) => (
                        <button 
                            onClick={ () => handleOpenModal(order.id) } 
                            key={order.id} 
                            className={styles.orderItem}>
                            <div className={styles.tag}></div>
                            <span>Mesa {order.table}</span>
                        </button>
                    ))}
                </section>

            </main>

            { isOpen && <ModalOrder /> }
        </>
    )
}