import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/gerson')({
    component: RouteComponent,
})

function RouteComponent() {
    return <img src="src\gerson.png" alt="Gerson" />
}
