<template>
  <section id="hero" class="flex items-center justify-center bg-cream py-20 md:py-32 relative overflow-hidden">
    <!-- Decorative background blobs -->
    <div class="absolute top-20 right-10 w-72 h-72 bg-rose-light/30 rounded-full blur-3xl"></div>
    <div class="absolute bottom-20 left-10 w-96 h-96 bg-blush/40 rounded-full blur-3xl"></div>
    
    <div class="container mx-auto px-6 py-20 relative z-10">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left: Text Content -->
          <div class="order-2 lg:order-1">
            <!-- Greeting -->
            <p class="text-text-light text-lg mb-4">Hello, I'm</p>
            
            <!-- Name -->
            <h1 class="text-5xl md:text-7xl font-bold text-brown mb-6">
              Meklit Baye
            </h1>
            
            <!-- Title/Role -->
            <p class="text-2xl md:text-3xl text-text-dark mb-8">
              Manager & Leader
            </p>
            
            <!-- Description -->
            <p class="text-lg text-text-light mb-12 leading-relaxed">
              Passionate about driving organizational excellence through strategic leadership, 
              innovation, and building high-performing teams that deliver exceptional results.
            </p>
            
            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="#contact" 
                class="px-8 py-3 bg-brown text-cream rounded-full hover:bg-brown-light transition-all hover:scale-105 text-center"
              >
                Get In Touch
              </a>
              <a 
                href="#about" 
                class="px-8 py-3 border-2 border-brown text-brown rounded-full hover:bg-brown hover:text-cream transition-all text-center"
              >
                Learn More
              </a>
            </div>
            
            <!-- Social Links -->
            <div class="flex gap-6">
              <a 
                v-for="social in socialLinks" 
                :key="social.name"
                :href="social.url" 
                :aria-label="social.name"
                class="text-text-light hover:text-brown transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon :name="social.icon" class="w-6 h-6" />
              </a>
            </div>
          </div>

          <!-- Right: Picture -->
          <div class="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div class="relative">
              <!-- Decorative background -->
              <div class="absolute -inset-4 bg-gradient-to-br from-rose/30 via-blush/40 to-mauve/30 rounded-full blur-2xl"></div>
              
              <!-- Picture container with border -->
              <div class="relative bg-cream rounded-full p-2 shadow-xl">
                <div class="w-[28rem] h-[28rem] md:w-[32rem] md:h-[32rem] rounded-full overflow-hidden border-4 border-rose/20">
                  <NuxtImg 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=800&fit=crop" 
                    alt="Meklit Baye" 
                    class="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <!-- Small decorative dots -->
              <div class="absolute -top-4 -right-4 w-20 h-20 bg-rose/40 rounded-full"></div>
              <div class="absolute -bottom-6 -left-6 w-16 h-16 bg-mauve/40 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const socialLinks = [
  { name: 'LinkedIn', icon: 'mdi:linkedin', url: '#' },
  { name: 'Twitter', icon: 'mdi:twitter', url: '#' },
  { name: 'GitHub', icon: 'mdi:github', url: '#' },
]
</script>