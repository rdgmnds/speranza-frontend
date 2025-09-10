"use client"

import styles from './styles.module.scss';
import { Button } from '../button';
import { api } from '@/services/api';
import { getCookieClient } from '@/lib/cookieClient';

import { UploadCloud } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import Image from 'next/image';
import { toast } from 'sonner';

interface CategoryProps {
    id: string;
    name: string;
}

interface Props {
    categories: CategoryProps[];
}

export function Form({ categories }: Props){
    const [image, setImage] = useState<File>();
    const [previewImage, setPreviewImage] = useState("");

    // CARREGA IMAGEM DO PRODUTO
    function handleFile(e: ChangeEvent<HTMLInputElement> ){
        if (e.target.files && e.target.files[0]){
            const image = e.target.files[0];

            if (image.type !== "image/png" && image.type !== "image/jpeg"){
                return;
            }

            setImage(image);
            setPreviewImage(URL.createObjectURL(image));
        }
    }

    // REGISTRA O PRODUTO
    async function handleRegisterProduct(formData: FormData){
        const categoryIndex = formData.get("category");
        const name = formData.get("name");
        const price = formData.get("price");
        const description = formData.get("description");

        if (!categoryIndex || !name || !price || !description || !image){
            toast.warning("Insira todas as informações do produto!");
            return;
        }

        const data = new FormData(); // formato necessário para lidar com files

        data.append("name", name);
        data.append("price", price);
        data.append("description", description);
        data.append("category_id", categories[Number(categoryIndex)].id);
        data.append("file", image);

        const token = await getCookieClient();

        try {
            await api.post("/product", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        } catch(err) {
            toast.error("Não foi possível cadastrar o produto...");
            return;
        }

        toast.success("Produto cadastrado com sucesso!");
        setPreviewImage("");

    }

    return(
        <main className={styles.container}>
            <h1>Criar produto</h1>
            <form action={handleRegisterProduct} className={styles.form}>

                <label className={styles.labelImage}>
                    <span>
                        <UploadCloud size={50} color='#FFF' />
                    </span>

                    <input
                        type='file'
                        accept='image/png, image/jpeg'
                        required
                        onChange={handleFile}
                    />

                    {previewImage && (
                        <Image
                            alt='Imagem do produto'
                            src={previewImage}
                            fill={true}
                            quality={100}
                            priority={true}
                            className={styles.preview}
                        />
                    )}

                </label>

                <select name='category'>
                    {categories.map((category, index) => (
                        <option key={category.id} value={index}>
                            {category.name}
                        </option>           
                    ))}
                </select>

                <input
                    type='text'
                    name='name'
                    placeholder='Digite o nome do produto..'
                    required
                    className={styles.input}
                />

                <input
                    type='text'
                    name='price'
                    placeholder='Digite o preço do produto...'
                    required
                    className={styles.input}
                />

                <textarea
                    className={styles.input}
                    placeholder='Descrição do produto...'
                    required
                    name='description'      
                ></textarea>

                <Button name='Cadastrar produto' />

            </form>
        </main>
    )
}