import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

export function App() {
 
  const [cadastroVeiculos, setCadastroVeiculos] = useState<TypeForm[]>([]);


  // Regras do Formulário
  const regras= z.object({
    nome: z.string().min(1, 'Campo obrigatório.'),
    ano: z.string().min(1, 'Campo obrigatório.'),
    marca: z.string().min(1, 'Campo obrigatório.'),
    modelo: z.string().min(1, 'Campo obrigatório.'),
    cor:z.string().min(1, 'Campo obrigatório.'),
  })
 
  type TypeForm = z.infer<typeof regras>

  const formulario = useForm<TypeForm>({
    resolver: zodResolver(regras)
  })

  // Submissão do formulário
  function enviarFormulario(camposDoFormulario: TypeForm) {
    setCadastroVeiculos(oldState => [...oldState, camposDoFormulario])
    formulario.reset();
 }

  return (
    <div className='flex flex-col items-center justify-center mt-4'>
      <h1>Lista cadastro</h1>
      <form onSubmit={formulario.handleSubmit(enviarFormulario)} className="flex flex-col gap-4">
        <div className="flex flex-col relative">
          <label>Nome:</label>
          <input {...formulario.register('nome')} type="text" className="border-1 border-solid border-gray-400 text-zinc-900 max-w-[400px] rounded-sm px-2 py-1" />
          {formulario.formState.errors.nome && (
            <span className="text-red-500 text-xs absolute -bottom-4 left-0">{formulario.formState.errors.nome.message}</span>
          )}
        </div>
        <div className="flex flex-col relative">
          <label>Ano:</label>
          <input {...formulario.register("ano")} type="text" className="border-1 border-solid border-gray-400 text-zinc-900 max-w-[400px] rounded-sm px-2 py-1" />
          {formulario.formState.errors.ano && (
            <span className="text-red-500 text-xs absolute -bottom-4 left-0">{formulario.formState.errors.ano.message}</span>
          )}
        </div>
        <div className="flex flex-col relative">
          <label>Marca:</label>
          <input {...formulario.register("marca")} type="text" className="border-1 border-solid border-gray-400 text-zinc-900 max-w-[400px] rounded-sm px-2 py-1" />
          {formulario.formState.errors.marca && (
            <span className="text-red-500 text-xs absolute -bottom-4 left-0">{formulario.formState.errors.marca.message}</span>
          )}
        </div>
   
        <div className="flex flex-col relative">
          <label>Modelo:</label>
          <input {...formulario.register("modelo")} type="text" className="border-1 border-solid border-gray-400 text-zinc-900 max-w-[400px] rounded-sm px-2 py-1" />
          {formulario.formState.errors.modelo && (
            <span className="text-red-500 text-xs absolute -bottom-4 left-0">{formulario.formState.errors.modelo.message}</span>
          )}
        </div>
        <div className="flex flex-col relative">
          <label>Cor:</label>
          <input {...formulario.register("cor")} type="text" className="border-1 border-solid border-gray-400 text-zinc-900 max-w-[400px] rounded-sm px-2 py-1" />
          {formulario.formState.errors.cor && (
            <span className="text-red-500 text-xs absolute -bottom-4 left-0">{formulario.formState.errors.cor.message}</span>
          )}
        </div>

        <div className="flex max-w-[400px] gap-4 justify-end mt-4">
          <button type="reset" className="p-2 border border-zinc-600 rounded-sm">Reset</button>
          <button className="p-2 border border-zinc-600 rounded-sm bg-zinc-900 text-zinc-50">Enviar</button>
        </div>
      </form>

      <div>
        {cadastroVeiculos.length > 0 && cadastroVeiculos.map((cadastroVeiculos, index) => {
          return (
            <>
              <p key={index}>{`Veículo ${index + 1}: Nome: ${cadastroVeiculos.nome}\\ Ano: ${cadastroVeiculos.ano} \\ Marca:${cadastroVeiculos.marca} \\ Modelo:${cadastroVeiculos.modelo} \\ Cor: Vermelha`}</p>
            </>
          )
        })}
      </div>
    </div>
  )
}