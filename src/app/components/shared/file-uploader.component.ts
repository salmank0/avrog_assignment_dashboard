import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-uploader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-4">
      <label class="block text-sm font-semibold text-gray-300 mb-1.5">{{ label }}</label>
      
      <!-- Drop Zone -->
      <div
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)"
        (click)="fileInput.click()"
        [class.border-purple-500]="isDragging"
        [class.bg-purple-950]="isDragging"
        [class.bg-opacity-20]="isDragging"
        class="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-700 hover:border-purple-500 rounded-lg p-6 bg-gray-800 bg-opacity-50 cursor-pointer transition-all text-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <span class="text-sm text-gray-300 font-medium">Drag & drop files here, or <span class="text-purple-400 font-semibold underline">browse</span></span>
        <span class="text-xs text-gray-500 mt-1">Supports JPEG, PNG, GIF, WebP (Max 5MB each)</span>
        
        <input
          #fileInput
          type="file"
          [multiple]="multiple"
          accept="image/*"
          class="hidden"
          (change)="onFileSelected($event)"
        />
      </div>

      <!-- File Previews -->
      <div *ngIf="previews.length > 0" class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div *ngFor="let item of previews; let i = index" class="relative group border border-gray-700 rounded-lg overflow-hidden aspect-square bg-gray-900">
          <img [src]="item.url" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              (click)="removeFile(i)"
              class="bg-red-600 hover:bg-red-700 text-white rounded-full p-1.5 shadow-lg focus:outline-none transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
          <div class="absolute bottom-0 inset-x-0 bg-black bg-opacity-70 text-[10px] text-gray-300 px-2 py-1 truncate">
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FileUploaderComponent {
  @Input() label = 'Upload Images';
  @Input() multiple = true;
  @Output() filesSelected = new EventEmitter<File[]>();

  selectedFiles: File[] = [];
  previews: { name: string; url: string }[] = [];
  isDragging = false;

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    if (event.dataTransfer?.files) {
      this.handleFiles(event.dataTransfer.files);
    }
  }

  onFileSelected(event: any): void {
    if (event.target.files) {
      this.handleFiles(event.target.files);
    }
  }

  handleFiles(fileList: FileList): void {
    const filesArray = Array.from(fileList);
    const imageFiles = filesArray.filter(file => file.type.startsWith('image/'));

    if (this.multiple) {
      this.selectedFiles = [...this.selectedFiles, ...imageFiles];
    } else {
      this.selectedFiles = imageFiles.slice(0, 1);
      this.previews = [];
    }

    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (this.multiple) {
          this.previews.push({ name: file.name, url: e.target.result });
        } else {
          this.previews = [{ name: file.name, url: e.target.result }];
        }
      };
      reader.readAsDataURL(file);
    });

    this.filesSelected.emit(this.selectedFiles);
  }

  removeFile(index: number): void {
    this.selectedFiles.splice(index, 1);
    this.previews.splice(index, 1);
    this.filesSelected.emit(this.selectedFiles);
  }

  clear(): void {
    this.selectedFiles = [];
    this.previews = [];
    this.filesSelected.emit([]);
  }
}
