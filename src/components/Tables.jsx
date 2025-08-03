
import React from 'react';
import styles from './TablesDemo.module.css';

const tableData = [
  { id: 1, name: 'Brandon Jacob', position: 'Designer', age: 28, startDate: '2016-05-25' },
  { id: 2, name: 'Bridie Kessler', position: 'Developer', age: 35, startDate: '2014-12-05' },
  { id: 3, name: 'Ashleigh Langosh', position: 'Finance', age: 45, startDate: '2011-08-12' },
  { id: 4, name: 'Angus Grady', position: 'HR', age: 34, startDate: '2012-06-11' },
  { id: 5, name: 'Raheem Lehner', position: 'Dynamic Division Officer', age: 47, startDate: '2011-04-19' },
];

const Tables = () => {
  return (
    <div className={styles.tableGeneral}>
      <h1>General Tables</h1>
      <p><span>Home</span> / Tables / General</p>

      <div className={styles.tableGrid}>
        
        <div className={styles.tableBox}>
          <h4>Default Table</h4>
          <table className={styles.defaultTable}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>

        
        <div className={styles.tableBox}>
          <h4>Striped Table</h4>
          <table className={`${styles.defaultTable} ${styles.striped}`}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>

       
        <div className={styles.tableBox} >
          <h4>Dark Table</h4>
          <table className={`${styles.defaultTable} ${styles.dark}`}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>

        <div className={styles.tableBox}>
          <h4>Hoverable Table</h4>
          <table className={`${styles.defaultTable} ${styles.hoverable}`}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>

       
        <div className={styles.tableBox}>
          <h4>Active Table (Row #3)</h4>
          <table className={styles.defaultTable}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (
              <tr key={row.id} className={row.id === 3 ? styles.activeRow : ''}>
                <td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>

        
        <div className={styles.tableBox}>
          <h4>Bordered Table</h4>
          <table className={`${styles.defaultTable} ${styles.bordered}`}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>

       
        <div className={styles.tableBox}>
          <h4>Borderless Table</h4>
          <table className={`${styles.defaultTable} ${styles.borderless}`}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>

        <div className={styles.tableBox}>
          <h4>Small Table</h4>
          <table className={`${styles.defaultTable} ${styles.small}`}>
            <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Age</th><th>Start Date</th></tr></thead>
            <tbody>{tableData.map(row => (<tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.position}</td><td>{row.age}</td><td>{row.startDate}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default Tables;
