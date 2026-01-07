'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { Note } from '@/types/note';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onEdit, onDelete }: Props) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between">
          <CardTitle>{note.title}</CardTitle>
          <div className="flex gap-1">
            <Button size="icon" variant="ghost" onClick={() => onEdit(note)}>
              <Edit size={16} />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(note._id)}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(note.createdAt), { addSuffix: true })}
        </p>
      </CardHeader>
      <CardContent>
        <p className="text-sm">{note.content}</p>
      </CardContent>
    </Card>
  );
}
