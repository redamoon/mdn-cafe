import type { ConfigType } from "~/types/microcms"

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig() as ConfigType
  const id = getRouterParam(event, "id")
  return await $fetch(`${config.public.apiUrl}/information/${id}`, {
    headers: { "X-MICROCMS-API-KEY": config.apiKey },
  })
})
