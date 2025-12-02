<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-cream-dark">
    <nav class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <a href="#hero" class="text-2xl font-bold text-brown hover:text-brown-light transition-colors">
          Meklit Baye
        </a>

        <ul class="hidden md:flex items-center gap-8">
          <li v-for="item in navItems" :key="item.id">
            <a 
              v-if="!item.isButton"
              :href="item.href" 
              class="text-text-light hover:text-brown transition-colors"
            >
              {{ item.label }}
            </a>
            <a 
              v-else
              :href="item.href" 
              class="px-6 py-2 bg-brown text-cream rounded-full hover:bg-brown-light transition-colors"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>

        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden text-brown"
          aria-label="Toggle menu"
        >
          <Icon 
            :name="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" 
            class="w-6 h-6" 
          />
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div v-if="mobileMenuOpen" class="md:hidden mt-4 pb-4 border-t border-cream-dark pt-4">
        <ul class="flex flex-col gap-4">
          <li v-for="item in navItems" :key="item.id">
            <a 
              :href="item.href" 
              @click="mobileMenuOpen = false" 
              :class="[
                'block transition-colors',
                item.isButton 
                  ? 'px-6 py-2 bg-brown text-cream rounded-full hover:bg-brown-light text-center' 
                  : 'text-text-light hover:text-brown'
              ]"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const navItems = [
  { id: 'about', label: 'About', href: '#about', isButton: false },
  { id: 'experiences', label: 'Experience', href: '#experiences', isButton: false },
  { id: 'contributions', label: 'Contributions', href: '#contributions', isButton: false },
  { id: 'certifications', label: 'Certifications', href: '#certifications', isButton: false },
  { id: 'blog', label: 'Blog', href: '#blog', isButton: false },
  { id: 'contact', label: 'Contact', href: '#contact', isButton: true },
]
</script>