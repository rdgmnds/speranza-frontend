"use client"

import styles from '../../page.module.scss';
import { api } from '@/services/api';

import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { toast } from 'sonner';

export function Signup(){

  // REGISTRA USUÁRIO
  async function handleRegister(formData: FormData){

    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    
    if (!name || !email || !password){
      toast.error("Preencha todos os campos!");
      return;
    }

    try{
      await api.post('/users', {
        name,
        email,
        password,
      })
    }catch(err){
        toast.error("Erro ao tentar criar a conta: " + err);
        return;
    }

    toast.success("Conta criada com sucesso!");
    redirect('/');

  }

  return(
  <>
    <div className={styles.containerCenter}>

      <Image
        src={"/logo.png"}
        alt="Logo da pizzaria Speranza"
        width={300}
        height={140}
      />

      <section className={styles.login}>
      <h1>Criando sua conta</h1>
        <form action={handleRegister}> 
          <input
            type='text'
            required
            name='name'
            placeholder='Digite seu nome completo'
            className={styles.input}
          />

          <input
            type='email'
            required
            name='email'
            placeholder='Digite seu e-mail'
            className={styles.input}
          />

          <input
            type='password'
            required
            name='password'
            placeholder='Cadastre uma senha'
            className={styles.input}
          />

          <button type='submit'>
            Cadastrar
          </button>
        </form>

        <Link href='/' className={styles.text}>
          Já tem uma conta? Clique aqui!
        </Link>       

      </section>

    </div>
  </>
)
}