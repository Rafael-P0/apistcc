import controller from './controller/controller.js'

export function adicionarRotas(api) {
    api.use(controller)
}