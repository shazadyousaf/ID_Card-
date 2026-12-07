export const ACCESS_DDL_SQL = `-- ============================================================
-- Microsoft Access DDL Schema: ID Card Printing Database
-- Paste into Access Query Design (SQL View) and execute once
-- ============================================================

CREATE TABLE tblStaffCards (
    ID COUNTER CONSTRAINT PK_tblStaffCards PRIMARY KEY,
    CardNumber TEXT(30) NOT NULL,
    NameTitle TEXT(15),
    FullName TEXT(100) NOT NULL,
    JobTitle TEXT(100),
    Department TEXT(80),
    BloodGroup TEXT(10),
    Phone TEXT(30),
    Email TEXT(100),
    IssueDate DATETIME,
    ExpiryDate DATETIME,
    Status TEXT(20),
    PhotoPath TEXT(255),
    SelectedForPrint YESNO
);

CREATE TABLE tblVisitorPasses (
    ID COUNTER CONSTRAINT PK_tblVisitorPasses PRIMARY KEY,
    PassNumber TEXT(30) NOT NULL,
    NameTitle TEXT(15) NOT NULL,
    FullName TEXT(100) NOT NULL,
    VisitorTitle TEXT(100),
    Organization TEXT(100),
    HostName TEXT(100),
    Department TEXT(80),
    Purpose TEXT(150),
    VisitDate DATETIME,
    ValidUntil TEXT(30),
    AccessZone TEXT(80),
    PhotoPath TEXT(255),
    Status TEXT(20),
    SelectedForPrint YESNO
);

CREATE TABLE tblCardSettings (
    SettingID INTEGER CONSTRAINT PK_tblCardSettings PRIMARY KEY,
    OrganizationName TEXT(120),
    OrganizationSubtitle TEXT(120),
    SignatoryName TEXT(80),
    SignatoryTitle TEXT(80),
    EmergencyContact TEXT(100)
);`;

export const ACCESS_QUERIES_SQL = `-- ============================================================
-- Query 1: qrySingleIDCard (Used by rptSingleIDCard)
-- Filters to the active record selected in frmStaffEntry
-- ============================================================
SELECT ID, CardNumber, Trim([NameTitle] & " " & [FullName]) AS DisplayName,
       JobTitle, Department, BloodGroup, Phone, Email,
       IssueDate, ExpiryDate, Status, PhotoPath
FROM tblStaffCards
WHERE ID = [Forms]![frmStaffEntry]![ID];

-- ============================================================
-- Query 2: qryMultiIDCards_Page (Used by rptMultiIDCardPage)
-- Pulls all records checked for batch single-page printing
-- ============================================================
SELECT ID, CardNumber, Trim([NameTitle] & " " & [FullName]) AS DisplayName,
       JobTitle, Department, BloodGroup, IssueDate, ExpiryDate, PhotoPath
FROM tblStaffCards
WHERE SelectedForPrint = True AND Status = 'Active'
ORDER BY CardNumber ASC;

-- ============================================================
-- Query 3: qryVisitorWithNameTitle (Used by rptVisitorIDCard)
-- Concatenates NameTitle + FullName and exposes VisitorTitle
-- ============================================================
SELECT ID, PassNumber, NameTitle, FullName,
       Trim([NameTitle] & " " & [FullName]) AS TitledFullName,
       VisitorTitle, Organization, HostName, Department,
       Purpose, VisitDate, ValidUntil, AccessZone, PhotoPath, Status
FROM tblVisitorPasses
ORDER BY VisitDate DESC, PassNumber DESC;`;

export const ACCESS_VBA_MODULE = `' ============================================================
' Module: modIDCardPrint
' Microsoft Access VBA Print Controller for All Three Reports
' ============================================================
Option Compare Database
Option Explicit

' 1. Print Single ID Card Report (Current Staff Record)
Public Sub PrintSingleIDCard(ByVal lngRecordID As Long, Optional ByVal blnPreview As Boolean = True)
    Dim intMode As AcView
    intMode = IIf(blnPreview, acViewPreview, acViewNormal)

    DoCmd.OpenReport "rptSingleIDCard", intMode, , "ID = " & lngRecordID
End Sub

' 2. Print Multiple ID Cards on Single Page (Batch Queue)
'    Configure rptMultiIDCardPage -> Page Setup -> Columns = 2
'    Column Spacing = 0.25", Width = 3.37", Height = 2.125" (CR80)
Public Sub PrintMultipleIDCardsSinglePage(Optional ByVal blnPreview As Boolean = True)
    Dim lngCount As Long
    lngCount = DCount("ID", "tblStaffCards", "SelectedForPrint = True")

    If lngCount = 0 Then
        MsgBox "Please check at least one record for batch printing.", vbExclamation, "No Cards Selected"
        Exit Sub
    End If

    DoCmd.OpenReport "rptMultiIDCardPage", IIf(blnPreview, acViewPreview, acViewNormal)
End Sub

' 3. Print Visitor ID Card with Name Title Report
'    Report Control txtTitledName ControlSource: =Trim([NameTitle] & " " & [FullName])
Public Sub PrintVisitorIDCardWithTitle(ByVal lngVisitorID As Long, Optional ByVal blnPreview As Boolean = True)
    Dim intMode As AcView
    intMode = IIf(blnPreview, acViewPreview, acViewNormal)

    DoCmd.OpenReport "rptVisitorIDCard", intMode, , "ID = " & lngVisitorID
End Sub

' 4. Toggle Print Selection for All Active Staff
Public Sub SelectAllActiveForBatchPrint(ByVal blnSelect As Boolean)
    CurrentDb.Execute "UPDATE tblStaffCards SET SelectedForPrint = " & IIf(blnSelect, "True", "False") & " WHERE Status = 'Active';", dbFailOnError
End Sub`;
