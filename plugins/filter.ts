import { DateTime } from "luxon"
import { defineNuxtPlugin } from "#app"

type FormatDate = string | undefined

export default defineNuxtPlugin((/* nuxtApp */) => {
  return {
    provide: {
      formatDate: (value: FormatDate) => {
        if (!value) {
          return ""
        }
        const valueDate = DateTime.fromISO(value)
        return valueDate.toFormat("yyyy.MM.dd")
      },
    },
  }
})
