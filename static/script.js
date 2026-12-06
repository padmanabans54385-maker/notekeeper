document.addEventListener('DOMContentLoaded', () => {

    // HTML ELEMENTS
    const noteForm = document.querySelector('.note-card');
    const titleInput = document.getElementById('note-title');
    const contentInput = document.getElementById('note-content');
    const notesList = document.getElementById('notes-list');
    const notesCount = document.querySelector('.notes-count');
    const saveButtonText = noteForm.querySelector('.btn-save span');
    let editingNoteId = null;


    // GET NOTES FROM DATABASE
    async function loadNotes() {

        try {

            const response = await fetch('/notes');

            if (!response.ok) {
                throw new Error('Failed to load notes');
            }

            const notes = await response.json();

            notesList.innerHTML = '';

            // UPDATE NOTES COUNT
            notesCount.textContent = notes.length;
            notesCount.setAttribute(
                'aria-label',
                `${notes.length} saved notes`
            );

            // DISPLAY EMPTY MESSAGE
            if (notes.length === 0) {

                notesList.innerHTML = `
                    <p class="empty-message">
                        No notes yet. Create your first note!
                    </p>
                `;

                return;
            }

            // DISPLAY EACH NOTE
            notes.forEach(note => {

                const noteCard = document.createElement('article');

                noteCard.className = 'saved-note-card';

                const noteHeader = document.createElement('div');
                noteHeader.className = 'saved-note-header';

                const noteTitle = document.createElement('h3');
                noteTitle.className = 'saved-note-title';
                noteTitle.textContent = note.title;

                const noteDate = document.createElement('span');
                noteDate.className = 'saved-note-meta';
                noteDate.textContent = note.date ? String(note.date).split(/[ T]/)[0] : '';

                const noteContent = document.createElement('p');
                noteContent.className = 'saved-note-content';
                noteContent.textContent = note.content;

                const noteFooter = document.createElement('div');
                noteFooter.className = 'saved-note-footer';

                const noteActions = document.createElement('div');
                noteActions.className = 'saved-note-actions';

                const editButton = document.createElement('button');
                editButton.type = 'button';
                editButton.className = 'btn-note-action btn-edit';
                editButton.textContent = 'Edit';
                editButton.addEventListener('click', () => {
                    editingNoteId = note.id;
                    titleInput.value = note.title;
                    contentInput.value = note.content;
                    if (saveButtonText) {
                        saveButtonText.textContent = 'Update Note';
                    }
                    titleInput.focus();
                    noteForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });

                const deleteButton = document.createElement('button');
                deleteButton.type = 'button';
                deleteButton.className = 'btn-note-action btn-delete';
                deleteButton.textContent = 'Delete';
                deleteButton.addEventListener('click', () => deleteNote(note.id));

                // BUILD NOTE CARD
                noteActions.appendChild(editButton);
                noteActions.appendChild(deleteButton);
                noteFooter.appendChild(noteActions);

                noteHeader.appendChild(noteTitle);
                noteHeader.appendChild(noteDate);

                noteCard.appendChild(noteHeader);
                noteCard.appendChild(noteContent);
                noteCard.appendChild(noteFooter);

                notesList.appendChild(noteCard);

            });

        } catch (error) {

            console.error('Error loading notes:', error);

            notesList.textContent = 'Unable to load notes. Please try again.';

        }
    }


    // DELETE NOTE FROM DATABASE
    async function deleteNote(noteId) {

        try {

            const response = await fetch(`/notes/${noteId}`, {
                method: 'DELETE'
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || 'Unable to delete note');
            }

            if (editingNoteId === noteId) {
                editingNoteId = null;
                noteForm.reset();
                if (saveButtonText) {
                    saveButtonText.textContent = 'Save Note';
                }
            }

            alert(result.message);

            loadNotes();

        } catch (error) {

            console.error('Error deleting note:', error);

            alert(error.message || 'Something went wrong');

        }
    }


    // SAVE OR UPDATE NOTE TO DATABASE
    noteForm.addEventListener('submit', async (event) => {

        event.preventDefault();

        const title = titleInput.value.trim();
        const content = contentInput.value.trim();

        // VALIDATION
        if (!title || !content) {

            alert('Please enter both title and content');

            return;
        }

        const isEditing = editingNoteId !== null;
        const url = isEditing ? `/notes/${editingNoteId}` : '/notes';
        const method = isEditing ? 'PUT' : 'POST';

        try {

            const response = await fetch(url, {

                method: method,

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    title: title,
                    content: content
                })

            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || 'Unable to save note');
            }

            // SUCCESS MESSAGE
            alert(result.message);

            // CLEAR FORM
            editingNoteId = null;
            noteForm.reset();
            if (saveButtonText) {
                saveButtonText.textContent = 'Save Note';
            }

            // RELOAD NOTES
            loadNotes();

        } catch (error) {

            console.error('Error saving note:', error);

            alert(error.message || 'Something went wrong');

        }

    });


    // LOAD NOTES WHEN PAGE OPENS
    loadNotes();

});
