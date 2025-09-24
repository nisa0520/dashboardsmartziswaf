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
    // } -->
