<!-- <template lang="pug">
    div.filedrop-filedrop-wrapper
    div.filedrop-box(
        @drop.prevent="dropHandler($event)"
        @dragover.prevent="setIsDragover(true)"
        @dragleave.prevent="setIsDragover(false)"
    )
        p.text-xl Drap and Drop File here

        div.file-box(v-for="file in allFiles")
        div {{ file.name }}
        div.action-btn(@click="deleteFile(f)")
</template>

<script lang="ts">
import Component from 'vue-class-component';
import Vue from 'vue';
import { Trash2Icon, FilePlusIcon } from 'vue-feather-icons';
import { Trash } from 'lucide-vue-next';

@Component({
components: {
    Trash2Icon,
    FilePlusIcon
}
})

export default class EventsTest extends Vue {
    allFiles: File[] = [];
    isDragover = false;

     deleteFile(file: File) {
        this.allFiles = this.allFiles.filter((f: File) => f!== file);
    }

    dropHandler(event: any, refName: string) {
        const droppedFiles = event.dataTransfer.files;
        droppedFiles.forEach((f: any) => {
            this.allFiles.push(f);
        });
    }

    setIsDragover(isDragover: boolean) {
        this.isDragover = isDragover;
    }
}
</script>
        // (this.$refs[refName] as HTMLElement).style.backgroundColor = 'red';
        // setTimeout(() => {
        //     (this.$refs[refName] ad HTMLElement).style.backgroundColor = 'white';
        // }, 1500);


    // dragOverHandler(refName: string) {
    //     (this.$refs[refName] ad HTMLElement).style.backgroundColor = 'green';
    // }

    // dragLeaveHandler(refName: string) {
    //     (this.$refs[refName] ad HTMLElement).style.backgroundColor = 'white';
    // } 
    
    
    <style scoped>
  .card {
    width: fit-content;
    height: 320px;
    background: #fff;
    box-shadow: 0px 1px 32px 8px rgba(0, 0, 0, 0.05);
    border-radius: 0.875rem;
    padding: 1.5rem;
    -webkit-user-drag: none;
    font-family:
      ui-sans-serif,
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Roboto,
      Noto Sans,
      Ubuntu,
      Cantarell,
      Helvetica Neue,
      Arial,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol,
      Noto Color emoji;
    overflow: hidden;
    --delay: 150ms;
  }

  .messages {
    width: 280px;
  }

  .message {
    width: 280px;
    border: 1.5px solid rgba(0, 0, 0, 0.08);
    border-radius: 0.5rem;
    padding: 1rem 1.25rem;
    display: flex;
    gap: 1rem;
    transform: scale(0);
    height: 0;
    box-shadow: 0px 4px 16px 8px rgba(0, 0, 0, 0.03);
    animation: show-message 200ms forwards;
    transform-origin: top center;
    visibility: hidden;
    transition: all 0.2s ease-in-out;
    cursor: pointer;
  }

  .message:hover {
    box-shadow: 0px 3px 16px 8px rgba(0, 0, 0, 0.07);
    transform: translateY(-2px) scale(1.1);
  }

  .message-icon {
    background: linear-gradient(135deg, rgb(255, 137, 176), rgb(126, 93, 255));
    width: 2.5rem;
    height: 2.5rem;
    min-width: 2.5rem;
    min-height: 2.5rem;
    border-radius: 1rem;
  }

  .message:nth-child(1) {
    animation-delay: calc(4 * var(--delay));
  }

  .message:nth-child(2) {
    animation-delay: calc(3 * var(--delay));
  }

  .message:nth-child(3) {
    animation-delay: calc(2 * var(--delay));
  }

  .message:nth-child(4) {
    animation-delay: var(--delay);
  }

  .message:nth-child(2) .message-icon {
    background: linear-gradient(180deg, rgb(242, 124, 40), rgb(255, 69, 243));
  }

  .message:nth-child(3) .message-icon {
    background: linear-gradient(90deg, rgb(242, 212, 40), rgb(255, 56, 56));
  }

  .message:nth-child(4) .message-icon {
    background: linear-gradient(45deg, rgb(70, 197, 255), rgb(64, 64, 255));
  }

  .message:nth-child(5) .message-icon {
    background: linear-gradient(45deg, rgb(247, 158, 85), rgb(231, 38, 249));
  }

  .message-info {
    display: flex;
    flex-direction: column;
  }

  .message-header {
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    line-height: 1;
    user-select: none;
    -webkit-user-select: none;
  }

  .message-title {
    font-size: 1rem;
    font-weight: 600;
  }

  .message-time {
    font-size: 0.875rem;
    color: #454545;
  }

  .message-time::before {
    content: "•";
    margin: 0 0.25rem;
    font-size: 0.875rem;
    color: #454545;
  }

  .message-content {
    margin-top: 0.5rem;
    line-height: 1;
    text-overflow: ellipsis;
    white-space: wrap;
    font-weight: 300;
  }

  @keyframes show-message {
    0% {
      transform: scale(0);
      margin-bottom: 0;
      visibility: visible;
    }
    100% {
      transform: scale(1);
      height: 100%;
      margin-bottom: 1rem;
      visibility: visible;
    }
  }
</style>

<template>
  <div class="card">
    <div class="messages">
      <div class="message">
        <div class="message-icon"></div>
        <div class="message-info">
          <div class="message-header">
            <div class="message-title">Uiverse</div>
            <div class="message-time">1m ago</div>
          </div>
          <div class="message-content">Message</div>
        </div>
      </div>
      <div class="message">
        <div class="message-icon"></div>
        <div class="message-info">
          <div class="message-header">
            <div class="message-title">Uiverse</div>
            <div class="message-time">1m ago</div>
          </div>
          <div class="message-content">Message</div>
        </div>
      </div>
      <div class="message">
        <div class="message-icon"></div>
        <div class="message-info">
          <div class="message-header">
            <div class="message-title">Uiverse</div>
            <div class="message-time">1m ago</div>
          </div>
          <div class="message-content">Message</div>
        </div>
      </div>
      <div class="message">
        <div class="message-icon"></div>
        <div class="message-info">
          <div class="message-header">
            <div class="message-title">Uiverse</div>
            <div class="message-time">1m ago</div>
          </div>
          <div class="message-content">Message</div>
        </div>
      </div>
      <div class="message">
        <div class="message-icon"></div>
        <div class="message-info">
          <div class="message-header">
            <div class="message-title">Uiverse</div>
            <div class="message-time">1m ago</div>
          </div>
          <div class="message-content">Message</div>
        </div>
      </div>
    </div>
  </div>
</template>
-->
