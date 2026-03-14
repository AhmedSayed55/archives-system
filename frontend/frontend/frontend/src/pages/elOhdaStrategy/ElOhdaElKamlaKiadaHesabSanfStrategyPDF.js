// HesabElsanfPDF.js
import React from 'react';
import image1 from './general.jpg';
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

const ElOhdaElKamlaKiadaHesabSanfStrategyPDF = ({ data }) => (
  <Document>
    <Page size="A4" orientation="landscape" style={styles.page}>
      <Text style={styles.header}> تقرير المشتريات لعهدة القيادة</Text>

      <View style={styles.table}>
        {/* Header Row */}
        <View style={styles.tableRow}>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الموقف من العهده  </Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الفرع الخاص </Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الموديل </Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الماركة </Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>الموقع</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>النوع</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>موقف الصرف</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>مسلسل خاص</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>التسلسلى</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>مواصفات الجهاز</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>حالة الاتصال</Text>
          </View>
          <View style={styles.tableColHeader}>
            <Text style={styles.cellText}>معلومات النظام</Text>
          </View>
          <View style={[styles.tableColHeader, styles.lastCol]}>
            <Text style={styles.cellText}>م</Text>
          </View>
        </View>

        {/* Data Rows */}
        {data.map((item, index) => (
          <View style={styles.tableRow} key={item.id}>
             <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.elmaokef_men_elohda}</Text>
            </View>
             <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.elfaraa_elkhas}</Text>
            </View>
             <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.elmodel}</Text>
            </View>
             <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.brand}</Text>
            </View>
             <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.location}</Text>
            </View>
             <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.type}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.maokefElSarf}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.mosalsal_khas}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.tasalsoly}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.moasafat_elgehaz}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.halet_eletesal}</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.cellText}>{item.maalomat_Elnezam}</Text>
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

export default ElOhdaElKamlaKiadaHesabSanfStrategyPDF;
