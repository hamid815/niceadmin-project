import styles from '../components/Datatable.module.css';
import React, { useState } from 'react';


const tableData = [
  { id: 1, name: 'Brandon Jacob', position: 'Designer', age: 28, startDate: '2016-05-25' },
  { id: 2, name: 'Bridie Kessler', position: 'Developer', age: 35, startDate: '2014-12-05' },
  { id: 3, name: 'Ashleigh Langosh', position: 'Finance', age: 45, startDate: '2011-08-12' },
  { id: 4, name: 'Angus Grady', position: 'HR', age: 34, startDate: '2012-06-11' },
  { id: 5, name: 'Raheem Lehner', position: 'Dynamic Division Officer', age: 47, startDate: '2011-04-19' },
];

const tables = [
  { title: 'Default Table', className: '' },
  { title: 'Dark Table', className: 'dark' },
  { title: 'Hoverable Rows', className: 'hover' },
  { title: 'Active Row', className: 'active' },
  { title: 'Bordered Table', className: 'bordered' },
  { title: 'Borderless Table', className: 'borderless' },
  { title: 'Striped Table', className: 'striped' },
  { title: 'Small Table', className: 'small' },
  { title: 'Table Variants', className: 'variants' }
];

const Datatablee = () => {
  const [index, setIndex] = useState(0);
  const current = tables[index];

  const nextTable = () => setIndex((prev) => (prev + 1) % tables.length);

  const renderRows = () => tableData.map(row => (
    <tr key={row.id} className={current.className === 'active' && row.id === 3 ? styles.active : ''}>
      <td>{row.id}</td>
      <td>{row.name}</td>
      <td>{row.position}</td>
      <td>{row.age}</td>
      <td>{row.startDate}</td>
    </tr>
  ));

  const renderTable = () => {
    if (current.className === 'variants') {
      return (
        <table className={`${styles.table}`}>
          <thead><tr><th>Class</th><th>Heading</th><th>Heading</th></tr></thead>
          <tbody>
            <tr className={styles.primary}><td>Primary</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.secondary}><td>Secondary</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.success}><td>Success</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.danger}><td>Danger</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.warning}><td>Warning</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.info}><td>Info</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.light}><td>Light</td><td>Cell</td><td>Cell</td></tr>
            <tr className={styles.dark}><td>Dark</td><td>Cell</td><td>Cell</td></tr>
          </tbody>
        </table>
      );
    }

    return (
      <table className={`${styles.table} ${styles[current.className]}`}>
        <thead>
          <tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr>
        </thead>
        <tbody>{renderRows()}</tbody>
      </table>
    );
  };

  return (
    <div className={styles.datatables}>
        <h1>Data Table</h1>
        <p>Home / Table/ <span>Data table</span></p>
      <div className={styles.container}>
        <h2>{current.title}</h2>
        {renderTable()}
        <button className={styles.nextBtn} onClick={nextTable}>Next Table</button>
      </div>
    </div>
  );
};



export default Datatablee;
