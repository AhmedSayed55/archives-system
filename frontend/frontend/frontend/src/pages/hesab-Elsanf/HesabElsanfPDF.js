// HesabElsanfPDF.js
import React from 'react';
import { Font } from '@react-pdf/renderer';
import amiriFont from '../../fonts/Amiri-Regular.ttf';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

Font.register({
  family: 'Amiri',
  src: amiriFont,
});

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 20,
    fontFamily: 'Amiri',
  },
  header: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#2d3436',
  },
  table: {
    display: 'table',
    width: '100%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#000',
    borderCollapse: 'collapse',
    marginTop: 10,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    borderBottomStyle: 'solid',
  },
  tableColHeader: {
    width: '14.28%',
    borderRightWidth: 1,
    borderRightColor: '#000',
    borderRightStyle: 'solid',
    padding: 5,
    backgroundColor: '#f0f0f0',
    fontWeight: 'bold',
  },
  tableCol: {
    width: '14.28%',
    borderRightWidth: 1,
    borderRightColor: '#000',
    borderRightStyle: 'solid',
    padding: 5,
  },
  firstCol: {
    borderRightWidth: 1,
    borderRightColor: '#000',
    borderRightStyle: 'solid',
  },
  lastCol: {
    borderRightWidth: 0,
  },
  cellText: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'Amiri',
  },
});

const HesabElsanfPDF = ({ data }) => (
  <Document>
    <Page size="A4" orientation="landscape" style={styles.page}>
      <Text style={styles.header}>تقرير حساب الصنف</Text>

      <View style={styles.table}>
        {/* Header Row */}
        <View style={styles.tableRow}>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>السريال</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الإسم</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>صفحة/دفتر</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>المتبقى من العهده</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الحالة</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الصنف</Text>
          </View>
          <View style={[styles.tableColHeader, styles.lastCol]}>
            <Text style={styles.cellText}>م</Text>
          </View>
        </View>

        {/* Data Rows */}
        {data.map((item, index) => (
          <View style={styles.tableRow} key={item.id}>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.serial}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.name}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.safha_dafter}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.ohda_remaining}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.elHala}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.elSanf}</Text>
            </View>
            <View style={[styles.tableCol, styles.lastCol]}>
              <Text style={styles.cellText}>{index + 1}</Text>
            </View>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

export default HesabElsanfPDF;
