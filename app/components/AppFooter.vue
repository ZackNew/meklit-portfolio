<template>
  <footer class="bg-brown text-cream">
    <div class="container mx-auto px-6 py-12">
      <div class="max-w-6xl mx-auto">
        <!-- Main Footer Content -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <!-- About/Bio -->
          <div>
            <h3 class="text-2xl font-bold mb-4">Meklit Baye</h3>
            <p class="text-cream/80 leading-relaxed mb-4">
              Manager & Leader passionate about driving excellence and building high-performing teams.
            </p>
            <!-- Social Links -->
            <div class="flex gap-4">
              <a 
                v-for="social in socialLinks" 
                :key="social.name"
                :href="social.url" 
                :aria-label="social.name"
                class="w-10 h-10 rounded-full bg-cream/10 hover:bg-rose/30 flex items-center justify-center transition-all hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon :name="social.icon" class="w-5 h-5" />
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="text-lg font-bold mb-4">Quick Links</h4>
            <ul class="space-y-2">
              <li v-for="link in quickLinks" :key="link.id">
                <a 
                  :href="link.href" 
                  class="text-cream/80 hover:text-rose-light transition-colors"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h4 class="text-lg font-bold mb-4">Get In Touch</h4>
            <ul class="space-y-3">
              <li class="flex items-center gap-3 text-cream/80">
                <Icon name="mdi:email" class="w-5 h-5 flex-shrink-0" />
                <a href="mailto:meklit@example.com" class="hover:text-rose-light transition-colors">
                  meklit@example.com
                </a>
              </li>
              <li class="flex items-center gap-3 text-cream/80">
                <Icon name="mdi:phone" class="w-5 h-5 flex-shrink-0" />
                <a href="tel:+1234567890" class="hover:text-rose-light transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li class="flex items-center gap-3 text-cream/80">
                <Icon name="mdi:map-marker" class="w-5 h-5 flex-shrink-0" />
                <span>City, Country</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-cream/20 my-8"></div>

        <!-- Bottom Footer -->
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-cream/70 text-sm">
          <p>© {{ currentYear }} Meklit Baye. All rights reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="hover:text-rose-light transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-rose-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())

const socialLinks = [
  { name: 'LinkedIn', icon: 'mdi:linkedin', url: '#' },
  { name: 'Twitter', icon: 'mdi:twitter', url: '#' },
  { name: 'GitHub', icon: 'mdi:github', url: '#' },
  { name: 'Instagram', icon: 'mdi:instagram', url: '#' }
]

const quickLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experiences', label: 'Experience', href: '#experiences' },
  { id: 'contributions', label: 'Contributions', href: '#contributions' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'contact', label: 'Contact', href: '#contact' }
]
</script>