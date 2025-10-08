<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <div class="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-full mb-4 shadow-lg">
          <Sparkles class="w-5 h-5" />
          <span>Tredly</span>
        </div>
        <h1 class="mb-3">Email, Reimagined for Slack & Teams</h1>
        <p class="text-muted-foreground">Stay in your flow. Let AI handle your inbox.</p>
      </div>

      <!-- Flowchart -->
      <div class="relative">
        <!-- Desktop Layout -->
        <div class="hidden lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-6 lg:items-stretch">
          <CompactFlowchartStep
            number="1"
            title="Start in Slack/Teams"
            description="Open your chat app and interact with Tredly like a teammate"
            icon-color="bg-blue-500"
            benefit="No context switching"
          >
            <template #icon>
              <MessageSquare class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>
          
          <div class="flex items-center justify-center">
            <ArrowRight class="w-8 h-8 text-blue-400" :stroke-width="2.5" />
          </div>

          <CompactFlowchartStep
            number="2"
            title="Compose Message"
            description="AI drafts polished, professional emails for you to review"
            icon-color="bg-purple-500"
            benefit="AI-powered drafting"
            :details="[
              'Tell Tredly what to say',
              'Review & approve draft',
              'Send automatically'
            ]"
          >
            <template #icon>
              <Sparkles class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>

          <div class="flex items-center justify-center">
            <ArrowRight class="w-8 h-8 text-purple-400" :stroke-width="2.5" />
          </div>

          <CompactFlowchartStep
            number="3"
            title="Receive Replies"
            description="Incoming emails appear directly in your Slack or Teams chat"
            icon-color="bg-green-500"
            benefit="Auto-organized"
            :details="[
              'Ongoing thread → same conversation',
              'New topic → new thread'
            ]"
          >
            <template #icon>
              <Inbox class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>

          <div class="flex items-center justify-center">
            <ArrowRight class="w-8 h-8 text-green-400" :stroke-width="2.5" />
          </div>

          <CompactFlowchartStep
            number="4"
            title="Keep the Conversation Going"
            description="Reply directly in chat, Tredly handles the rest automatically"
            icon-color="bg-orange-500"
            benefit="Seamless flow"
            :details="[
              'Type in Slack/Teams',
              'Tredly sends as email',
              'Never leave your chat app'
            ]"
          >
            <template #icon>
              <RefreshCw class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>
        </div>

        <!-- Tablet/Mobile Layout -->
        <div class="lg:hidden space-y-6">
          <CompactFlowchartStep
            number="1"
            title="Start in Slack/Teams"
            description="Open your chat app and interact with Tredly like a teammate"
            icon-color="bg-blue-500"
            benefit="No context switching"
          >
            <template #icon>
              <MessageSquare class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>
          
          <div class="flex justify-center">
            <ArrowDown class="w-8 h-8 text-blue-400" :stroke-width="2.5" />
          </div>

          <CompactFlowchartStep
            number="2"
            title="Compose Message"
            description="AI drafts polished, professional emails for you to review"
            icon-color="bg-purple-500"
            benefit="AI-powered drafting"
            :details="[
              'Tell Tredly what to say',
              'Review & approve draft',
              'Send automatically'
            ]"
          >
            <template #icon>
              <Sparkles class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>

          <div class="flex justify-center">
            <ArrowDown class="w-8 h-8 text-purple-400" :stroke-width="2.5" />
          </div>

          <CompactFlowchartStep
            number="3"
            title="Receive Replies"
            description="Incoming emails appear directly in your Slack or Teams chat"
            icon-color="bg-green-500"
            benefit="Auto-organized"
            :details="[
              'Ongoing thread → same conversation',
              'New topic → new thread'
            ]"
          >
            <template #icon>
              <Inbox class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>

          <div class="flex justify-center">
            <ArrowDown class="w-8 h-8 text-green-400" :stroke-width="2.5" />
          </div>

          <CompactFlowchartStep
            number="4"
            title="Keep the Conversation Going"
            description="Reply directly in chat, Tredly handles the rest automatically"
            icon-color="bg-orange-500"
            benefit="Seamless flow"
            :details="[
              'Type in Slack/Teams',
              'Tredly sends as email',
              'Never leave your chat app'
            ]"
          >
            <template #icon>
              <RefreshCw class="w-6 h-6" />
            </template>
          </CompactFlowchartStep>
        </div>
      </div>

      <!-- Loop Indicator -->
      <div class="mt-10 flex justify-center">
        <div class="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3.5 rounded-full shadow-lg">
          <RefreshCw class="w-5 h-5" />
          <span>Continuous flow — no inbox needed</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MessageSquare, Sparkles, ArrowRight, ArrowDown, RefreshCw, Inbox } from 'lucide-vue-next';
</script>