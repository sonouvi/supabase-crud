import { Injectable } from '@angular/core';
import {
  AuthChangeEvent,
  AuthSession,
  createClient,
  Session,
  SupabaseClient,
  User,
} from '@supabase/supabase-js'
import { initSupabase } from './utils/initSupabase';
import { from, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  supabase: SupabaseClient = createClient(initSupabase.supabaseUrl, initSupabase.supabaseKey)

  constructor() { }

  async addComment(comment: Comment) {
    const {data, error} = await this.supabase.from('trycomment').insert(comment)
    return {data, error};
  }

  getComments(): Observable<Comment[]> {
      const promise = this.supabase.from('trycomment').select('*');
      return from(promise).pipe(
        map((response) => {
         return response.data ?? [];
      }))
  }

  updateComment(dataToUpdate: {id: number; name: string; email: string; message: string}): Observable<void>{
    const promise = this.supabase.from('trycomment').update(dataToUpdate).match({id: dataToUpdate.id})
    return from(promise).pipe(map(()=>{}));
  }

  removeComment(id: number): Observable<void> {
    console.log(id)
    const promise = this.supabase.from('trycomment').delete().match({id: id})
    return from(promise).pipe(map(()=>{}));
  }
}