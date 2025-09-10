"use client"

import styles from './styles.module.scss';

import Image from 'next/image';
import Link from 'next/link';
import { LogOutIcon } from 'lucide-react';
import { deleteCookie } from 'cookies-next';
import { redirect } from 'next/navigation';
import { toast } from 'sonner';

export function Header(){

    // DESLOGA, REMOVE COOKIE E VOLTA PARA TELA DE LOGIN
    async function handleLogout(){
        deleteCookie("session", { path: "/" });
        toast.info("Sessão encerrada!");
        redirect("/");
    }

    return(
        <header className={styles.headerContainer}>
            <div className={styles.headerContent}>
                <Link href="/dashboard">
                    <Image
                        alt='Logo da Speranza Pizzaria'
                        src={"/logo.png"}
                        width={150}
                        height={80}
                        priority={true}
                        quality={100}
                    />
                </Link>

                <nav>
                    <Link href="/dashboard">
                        Dashboard
                    </Link>

                    <Link href="/dashboard/category">
                        Nova categoria
                    </Link>

                    <Link href="/dashboard/product">
                        Novo produto
                    </Link>

                    <form action={handleLogout}>
                        <button type='submit'>
                            <LogOutIcon size={25} color='#FFF' />
                        </button>
                    </form>
                </nav>

            </div>
        </header>
    )
}