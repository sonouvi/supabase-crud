import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SupabaseService } from './supabase.service'
export interface Comment {
  name: string,
  email: string,
  message: string
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'testsupaForm';

  commentForm: FormGroup;

  updateCommentForm: FormGroup;

  loading = false;
  success = false;
  error = '';

  data: any;

  tableLoading = false

  visible: boolean = false;

  dataToUpdate: {id: number; name: string; email: string; message: string}

  constructor(
    private fb: FormBuilder,
    private supabaseService: SupabaseService
  ) {}



  ngOnInit(): void {
    this.commentForm = this.fb.group({
      name: [''],
      email: ['', [Validators.email]],
      message: ['']
    });

    this.tableLoading = true;

    this.getData();


    this.updateCommentForm = this.fb.group({
      name: [''],
      email: ['', [Validators.email]],
      message: ['']
    });

  }

  onSubmit() {
      console.log("VALUES",this.commentForm.value)

      const mail = this.commentForm.get('email')
      if (mail) {
        this.supabaseService.addComment(this.commentForm.value).then(()=>{
          console.log("INSERT OKAY")
          this.getData()
        })
      }
  }

  getData(): void {
    this.supabaseService.getComments().subscribe(comments => {
      console.log("recuperation", comments)
      this.data = comments
      this.tableLoading = false
    })
  }

  onDelete(comment: any): void {
    console.log("COMMENT", comment)
    this.supabaseService.removeComment(comment.id).subscribe(()=>{
      console.log("DELETE OKAY")
      this.getData()
    })
  }

  showDialog(id: number, nameUpdate: string, emailUpdate: string, messageUpdate: string): void {
    this.visible = true;

    this.dataToUpdate = {
      id: 0,
      email: '',
      message: '',
      name: ''
    }

    this.dataToUpdate.id = id

    this.updateCommentForm.patchValue({
      name: nameUpdate,
      email: emailUpdate,
      message: messageUpdate
    })
  }

  onUpdate(): void {
    this.dataToUpdate.name = this.updateCommentForm.value.name
    this.dataToUpdate.email = this.updateCommentForm.value.email
    this.dataToUpdate.message = this.updateCommentForm.value.message

    this.supabaseService.updateComment(this.dataToUpdate).subscribe(()=>{
      console.log("UPDATE OKAY!!!!")
      this.getData()
      this.visible = false
    })

  }

}
