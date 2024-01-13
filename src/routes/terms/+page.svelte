<script lang="ts">
    import type { PageData } from './$types';
    import {onMount} from 'svelte';
    onMount(() => {
        if (
    localStorage.getItem('color-theme') === 'dark' ||
    (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
    })
</script>
<div class="bg-gray-900 h-auto min-h-screen justify-center text-center dark:bg-gray-900">
    <div
      class=" w-2/4  antialiased  mx-auto p-8 justify-center text-center items-center ">
      <div class="bg-gray-700 rounded-lg shadow-2xl">
      <h1 class="text-2xl font-bold mb-1 text-cyan-400 dark:text-cyan-400 pt-10">Terms and Conditions</h1>
      <p class="mb-6 text-black dark:text-white">Last Updated: October 11, 2023</p>

      <p class="mb-4  text-black dark:text-white mx-20">Please read these Terms and Conditions carefully before using the
        <a href="/" class="text-cyan-400 dark:text-cyan-400 underline font-bold">vlife.gg</a> website operated
        by vLife.gg.</p>

      <p class="mb-4 text-black mx-20 dark:text-white">By accessing or using the Service, you agree to be bound by these
        Terms. If you disagree with any part of the terms, then you may not access the Service.</p>

      <h2 class="text-xl font-semibold my-4 mx-20 text-cyan-400 text-left justify-start dark:text-cyan-400">1. Accounts</h2>
      <p class="mb-4 text-black mx-20 text-left dark:text-white">When you create an account with us, you must provide
        information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the
        Terms, which may result in immediate termination of your account on our Service.</p>

      <h2 class="text-xl font-semibold my-4 mx-20 text-cyan-400 dark:text-cyan-400 text-left justify-start">2. Prohibited Uses</h2>
      <p class="mb-4 text-black mx-20 text-left dark:text-white">You may not use the Service for any illegal or
        unauthorized purpose. You agree to comply with all laws, rules, and regulations applicable to your use of the
        Service.</p>

      <h2 class="text-xl font-semibold my-4 mx-20
text-left justify-start text-cyan-400 dark:text-cyan-400">3. Termination</h2>
      <p class="mb-4 text-black mx-20 text-left dark:text-white">We may terminate or suspend access to our Service
        immediately, without prior notice or liability, for any reason whatsoever, including, without limitation, if you
        breach the Terms.</p>

      <h2 class="text-xl font-semibold my-4 mx-20
text-left justify-start text-cyan-400 dark:text-cyan-400">4. Links To Other Web Sites</h2>
      <p class="mb-4 text-black mx-20 text-left dark:text-white">Our Service may contain links to third-party web sites or
        services that are not owned or controlled by vLife.gg. vLife.gg has no control over and assumes no responsibility
        for, the content, privacy policies, or practices of any third-party web sites or services.</p>

      <h2 class="text-xl font-semibold my-4 mx-20
text-left justify-start text-cyan-400 dark:text-cyan-400">5. Limitation of Liability</h2>
      <p class="mb-4 text-black mx-20 text-left dark:text-white">In no event shall vLife.gg, nor its directors, employees,
        partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or
        punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses,
        resulting from (a) your access to or use of or inability to access or use the Service; (b) any unauthorized access
        to or use of our servers and/or any personal information stored therein.</p>

      <h2 class="text-xl font-semibold my-4 mx-20
text-left justify-start text-cyan-400 dark:text-cyan-400">6. Changes</h2>
      <p class="mb-4 text-black mx-20 text-left dark:text-white">We reserve the right, at our sole discretion, to modify
        or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion.
      </p>

      <h2 class="text-xl font-semibold my-4 mx-20
text-left justify-start text-cyan-400 dark:text-cyan-400">7. Contact Us</h2>
    <p class="mb-4 pb-10 text-black mx-20 text-left dark:text-white">If you have any questions about these Terms, please
      contact us at <span class=" underline italic font-bold text-cyan-400 dark:text-cyan-400">contact@vlife.gg</span>.
    </p>
  </div>
  </div>
</div>