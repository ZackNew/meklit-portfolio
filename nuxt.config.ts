import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ["@nuxt/icon", "@nuxt/image"],

  app: {
    head: {
      title: "Meklit baye - Portfolio",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Professional portfolio of Meklit baye - Some girl from around the block",
        },
        {
          name: "keywords",
          content:
            "a girl from around the block",
        },
        { name: "author", content: "Meklit Baye" },
        { name: "robots", content: "index, follow" },

        { property: "og:type", content: "website" },
        {
          property: "og:title",
          content: "Meklit Baye - Some girl from around the block",
        },
        {
          property: "og:description",
          content:
            "Professional portfolio showcasing projects, experience, and expertise in web development",
        },
        { property: "og:image", content: "/og-image.png" },
        { property: "og:url", content: "https://meklit.com" },

        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Meklit Baye - Some girl' },
        { name: 'twitter:description', content: 'Professional portfolio showcasing projects, experience, and expertise in web development' },
        { name: 'twitter:image', content: '/og-image.png' },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "canonical", href: "https://meklit.com" },
      ],
    },
  },

  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
})