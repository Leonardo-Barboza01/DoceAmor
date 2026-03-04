import {Router} from 'express'

// Importação de controlls

import { CategoriaControllers } from '../Controllrs/Categoria/CategoriaControllrs'
import { ProdutoControllers} from '../Controllrs/Produto/ProdutoControllers'

const router = Router()

// Metado POST - 
router.post('/CadastrarCategoria' ,  new CategoriaControllers().cadastrarCategoria)
router.post('/CadastrarProduto' , new ProdutoControllers().cadastrarProduto)

// Metodo GET - 
router.get('/VisualizarProduto', new ProdutoControllers().visualizarProduto)
router.get('/VisualizarCategoria', new CategoriaControllers().visualizarCategoria)

// Metado PUT - 
router.put('/AlterarProduto' , new ProdutoControllers().alterarProduto)
router.put('/AlterarCategoria' , new CategoriaControllers().alterarCategoria)

// Metedo Delete - 
router.delete('/ApagarProduto/:id' , new ProdutoControllers().apagarProduto)
router.delete('/ApagarCategoria/:id' , new CategoriaControllers().apagarCategoria)

export default router