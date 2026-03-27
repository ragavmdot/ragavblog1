import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-bloginfo',
  templateUrl: './bloginfo.component.html',
  styleUrls: ['./bloginfo.component.css']
})
export class BloginfoComponent {
  @Input() blog: any;
  @Output() backToBlogs = new EventEmitter<void>();
}
