
import './App.css';

import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from './firebase'; // Импорт из firebase.js

function App() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [dates, setDates] = useState<any>([]);

  // Загрузка дат
  useEffect(() => {
    const fetchDates = async () => {
      const querySnapshot = await getDocs(collection(db, 'dates'));
      setDates(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchDates();
  }, []);
  console.log('dates', dates);

  // Добавление даты
  const addDate = async () => {
    console.log('add date');
    if (name && date) {
      await addDoc(collection(db, 'dates'), {
        name,
        date,
        description,
        userChatId: 578593650 // Твой chat_id из шага 1
      });
      setName(''); setDate(''); setDescription('');
      // Перезагрузи список
      const querySnapshot = await getDocs(collection(db, 'dates'));
      setDates(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }
  };

  // Удаление
  const deleteDate = async (id: any) => {
    await deleteDoc(doc(db, 'dates', id));
    setDates(dates.filter((d: any) => d.id !== id));
  };

  // вынести в хэлперы
  const getAge = (date: string) => {
    const birthYear = parseInt(date.split('-')[0]);
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    console.log('currentYear', currentYear);
    return currentYear - birthYear;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Напоминалка дат</h1>
      <input
        type="text"
        placeholder="Имя (например, День рождения Маши)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        type="text"
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={addDate}>Добавить</button>

      <ul>
        {dates.map((d: any) => (
          <li key={d.id}>
            <strong>{d.name}</strong> ({d.date}) - {d.description}
            <button onClick={() => deleteDate(d.id)} style={{ marginLeft: '10px' }}>Удалить</button>
            <p>в этом году исполняется {getAge(d.date)} лет</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
