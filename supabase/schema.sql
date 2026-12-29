CREATE TABLE sessions (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject text NOT NULL,
    tutor text NOT NULL,
    category text NOT NULL,
    description text NOT NULL,
    day text NOT NULL,
    start_time text NOT NULL,
    end_time text NOT NULL,
    room text NOT NULL,
    lat double precision NOT NULL,
    lng double precision NOT NULL,
    seats int NOT NULL,
    color text NOT NULL
);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read sessions"
ON sessions
FOR SELECT
TO anon, authenticated
USING (true);


CREATE TABLE bookings (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id uuid NOT NULL DEFAULT auth.uid()
        REFERENCES auth.users(id),
    session_id bigint NOT NULL REFERENCES sessions(id),
    student_id text NOT NULL,
    topic text NOT NULL,
    checked_in boolean NOT NULL DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now(),
    UNIQUE (user_id, session_id)
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;


INSERT INTO sessions
(subject, tutor, category, day, start_time, end_time,
room, lat, lng, seats, color, description)
VALUES

('Data Structures', 'Ana Cruz, BSIT 4', 'Programming',
'Mon', '15:00', '16:30', 'ICT Building, Lab 2',
8.4542, 124.6319, 5, '#2563EB',
'Linked lists, stacks, queues, and trees, with worked exercises.'),

('Calculus 1', 'Miguel Santos, BSCE 3', 'Math',
'Mon', '15:30', '17:00', 'Science Hall, Room 201',
8.4549, 124.6325, 8, '#7C3AED',
'Limits, derivatives, and practice for the long exam.'),

('Web Development', 'Lea Ramos, BSIT 3', 'Programming',
'Tue', '13:00', '14:30', 'ICT Building, Lab 1',
8.4542, 124.6319, 6, '#0891B2',
'HTML, CSS, and JavaScript basics for your first website.'),

('General Physics', 'Carlo Reyes, BSEE 4', 'Science',
'Wed', '10:00', '11:30', 'Science Hall, Room 105',
8.4549, 124.6325, 4, '#16A34A',
'Kinematics and forces, one problem set at a time.'),

('Technical Writing', 'Bea Lim, BSEd 4', 'Languages',
'Thu', '16:00', '17:00', 'Library, Study Hall B',
8.4536, 124.6312, 10, '#EA580C',
'Reports, citations, and clear sentences for capstone papers.'),

('Accounting Basics', 'Paolo Tan, BSBA 3', 'Business',
'Fri', '09:00', '10:30', 'Business Hall, Room 3',
8.4531, 124.6330, 6, '#CA8A04',
'Debits, credits, and the accounting cycle with sample entries.'),

('Discrete Math', 'Nina Flores, BSCS 4', 'Math',
'Fri', '14:00', '15:30', 'Science Hall, Room 201',
8.4549, 124.6325, 5, '#DB2777',
'Logic, sets, and proofs with step-by-step solutions.'),

('Database Systems', 'Ivan Garcia, BSIT 4', 'Programming',
'Sat', '08:00', '10:00', 'ICT Building, Lab 3',
8.4542, 124.6319, 7, '#DC2626',
'ER diagrams, normalization, and SQL queries for your project.');

// POLICIES

CREATE POLICY "Users can read own bookings"
ON bookings
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
ON bookings
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
ON bookings
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookings"
ON bookings
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

// booking POLICIES

CREATE POLICY "Users can read own bookings"
ON bookings
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own bookings"
ON bookings
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
ON bookings
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookings"
ON bookings
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);