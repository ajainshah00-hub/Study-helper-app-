import React, { useState } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { Input } from "@/components/ui/input"; import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"; import { CheckCircle, Book, Clock, ClipboardList, Lightbulb } from "lucide-react"; import { motion } from "framer-motion";

export default function StudyHelperApp() { const [notes, setNotes] = useState([]); const [newNote, setNewNote] = useState(""); const [tasks, setTasks] = useState([]); const [newTask, setNewTask] = useState(""); const [schedule, setSchedule] = useState([]); const [newSubject, setNewSubject] = useState("");

const addNote = () => { if (newNote.trim() !== "") { setNotes([...notes, newNote]); setNewNote(""); } };

const addTask = () => { if (newTask.trim() !== "") { setTasks([...tasks, { text: newTask, done: false }]); setNewTask(""); } };

const toggleTask = (index) => { const updated = tasks.map((task, i) => i === index ? { ...task, done: !task.done } : task ); setTasks(updated); };

const addSchedule = () => { if (newSubject.trim() !== "") { setSchedule([...schedule, newSubject]); setNewSubject(""); } };

return ( <motion.div className="p-6 max-w-3xl mx-auto space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}> <h1 className="text-3xl font-bold text-center">📚 Study Helper App</h1> <p className="text-center text-gray-600">Organize your study life easily!</p>

<Tabs defaultValue="notes" className="mt-6">
    <TabsList className="grid grid-cols-4">
      <TabsTrigger value="notes">Notes</TabsTrigger>
      <TabsTrigger value="tasks">Homework</TabsTrigger>
      <TabsTrigger value="schedule">Timetable</TabsTrigger>
      <TabsTrigger value="motivation">Motivation</TabsTrigger>
    </TabsList>

    {/* Notes Section */}
    <TabsContent value="notes">
      <Card className="mt-4">
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Write a note..." value={newNote} onChange={(e) => setNewNote(e.target.value)} />
            <Button onClick={addNote}>Add</Button>
          </div>
          <ul className="list-disc pl-6">
            {notes.map((note, i) => (
              <li key={i} className="text-gray-700">{note}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </TabsContent>

    {/* Homework Section */}
    <TabsContent value="tasks">
      <Card className="mt-4">
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Add homework..." value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <Button onClick={addTask}>Add</Button>
          </div>
          <ul className="space-y-2">
            {tasks.map((task, i) => (
              <li key={i} className="flex items-center gap-2">
                <Button size="icon" variant="ghost" onClick={() => toggleTask(i)}>
                  <CheckCircle className={task.done ? "text-green-500" : "text-gray-400"} />
                </Button>
                <span className={task.done ? "line-through text-gray-500" : "text-gray-800"}>{task.text}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </TabsContent>

    {/* Timetable Section */}
    <TabsContent value="schedule">
      <Card className="mt-4">
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Add subject or schedule..." value={newSubject} onChange={(e) => setNewSubject(e.target.value)} />
            <Button onClick={addSchedule}>Add</Button>
          </div>
          <ul className="list-decimal pl-6">
            {schedule.map((item, i) => (
              <li key={i} className="text-gray-700">{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </TabsContent>

    {/* Motivation Section */}
    <TabsContent value="motivation">
      <Card className="mt-4">
        <CardContent className="text-center space-y-3">
          <Lightbulb className="mx-auto text-yellow-500" size={40} />
          <p className="text-lg italic">“Success is the sum of small efforts, repeated day in and day out.”</p>
          <p className="text-gray-500">– Robert Collier</p>
        </CardContent>
      </Card>
    </TabsContent>
  </Tabs>
</motion.div>

); }
