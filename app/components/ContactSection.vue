<template>
  <section id="contact" class="py-20 bg-cream relative overflow-hidden">
    <!-- Decorative background blobs -->
    <div class="absolute top-10 right-0 w-96 h-96 bg-rose-light/20 rounded-full blur-3xl"></div>
    <div class="absolute bottom-10 left-0 w-80 h-80 bg-blush/30 rounded-full blur-3xl"></div>

    <div class="container mx-auto px-6 relative z-10">
      <div class="max-w-5xl mx-auto">
        <!-- Section Title -->
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-brown mb-4">Get In Touch</h2>
          <p class="text-text-light text-lg">Let's connect and discuss how we can work together</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Info -->
          <div>
            <div class="bg-cream-dark rounded-3xl p-8 border-2 border-rose/20 mb-8 shadow-sm">
              <h3 class="text-2xl font-bold text-brown mb-6">Let's Talk</h3>
              <p class="text-text-light leading-relaxed mb-8">
                I'm always open to discussing new opportunities, collaborations, or just having a conversation about leadership and management.
              </p>

              <!-- Contact Details -->
              <div class="space-y-4">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-rose/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:email" class="w-6 h-6 text-brown" />
                  </div>
                  <div>
                    <p class="text-sm text-text-light mb-1">Email</p>
                    <a href="mailto:meklit@example.com" class="text-brown font-semibold hover:text-brown-light transition-colors">
                      meklit@example.com
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-rose/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:phone" class="w-6 h-6 text-brown" />
                  </div>
                  <div>
                    <p class="text-sm text-text-light mb-1">Phone</p>
                    <a href="tel:+1234567890" class="text-brown font-semibold hover:text-brown-light transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-rose/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:map-marker" class="w-6 h-6 text-brown" />
                  </div>
                  <div>
                    <p class="text-sm text-text-light mb-1">Location</p>
                    <p class="text-brown font-semibold">City, Country</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div class="flex gap-4">
              <a 
                v-for="social in socialLinks" 
                :key="social.name"
                :href="social.url" 
                :aria-label="social.name"
                class="w-12 h-12 rounded-full bg-cream-dark border-2 border-rose/20 flex items-center justify-center text-brown hover:bg-rose/20 hover:border-rose/40 transition-all hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon :name="social.icon" class="w-5 h-5" />
              </a>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="bg-cream-dark rounded-3xl p-8 shadow-sm">
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Name -->
              <div>
                <label for="name" class="block text-brown font-semibold mb-2">Name</label>
                <input 
                  type="text" 
                  id="name"
                  v-model="formData.name"
                  required
                  class="w-full px-4 py-3 bg-cream rounded-2xl border-2 border-transparent focus:border-rose/40 focus:outline-none transition-colors text-brown placeholder-text-light"
                  placeholder="Your name"
                />
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="block text-brown font-semibold mb-2">Email</label>
                <input 
                  type="email" 
                  id="email"
                  v-model="formData.email"
                  required
                  class="w-full px-4 py-3 bg-cream rounded-2xl border-2 border-transparent focus:border-rose/40 focus:outline-none transition-colors text-brown placeholder-text-light"
                  placeholder="your@email.com"
                />
              </div>

              <!-- Subject -->
              <div>
                <label for="subject" class="block text-brown font-semibold mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject"
                  v-model="formData.subject"
                  required
                  class="w-full px-4 py-3 bg-cream rounded-2xl border-2 border-transparent focus:border-rose/40 focus:outline-none transition-colors text-brown placeholder-text-light"
                  placeholder="What's this about?"
                />
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="block text-brown font-semibold mb-2">Message</label>
                <textarea 
                  id="message"
                  v-model="formData.message"
                  required
                  rows="5"
                  class="w-full px-4 py-3 bg-cream rounded-2xl border-2 border-transparent focus:border-rose/40 focus:outline-none transition-colors text-brown placeholder-text-light resize-none"
                  placeholder="Tell me more..."
                ></textarea>
              </div>

              <!-- Submit Button -->
              <button 
                type="submit"
                :disabled="isSubmitting"
                class="w-full px-8 py-3 bg-brown text-cream rounded-full hover:bg-brown-light transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {{ isSubmitting ? 'Sending...' : 'Send Message' }}
              </button>

              <!-- Success Message -->
              <p v-if="showSuccess" class="text-center text-accent font-semibold">
                Message sent successfully! 🎉
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)

const socialLinks = [
  { name: 'LinkedIn', icon: 'mdi:linkedin', url: '#' },
  { name: 'Twitter', icon: 'mdi:twitter', url: '#' },
  { name: 'GitHub', icon: 'mdi:github', url: '#' },
  { name: 'Instagram', icon: 'mdi:instagram', url: '#' }
]

const handleSubmit = async () => {
  isSubmitting.value = true
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Reset form
  formData.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
  
  isSubmitting.value = false
  showSuccess.value = true
  
  // Hide success message after 3 seconds
  setTimeout(() => {
    showSuccess.value = false
  }, 3000)
}
</script>