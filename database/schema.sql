/*
  PathPilot / AI-Powered Placement Management System
  Core SQL Server schema derived from the supplied SRS.
  Run this script against an empty SQL Server database.
*/

CREATE TABLE dbo.Roles (
    RoleID INT IDENTITY(1,1) CONSTRAINT PK_Roles PRIMARY KEY,
    RoleName NVARCHAR(50) NOT NULL CONSTRAINT UQ_Roles_RoleName UNIQUE,
    [Description] NVARCHAR(255) NULL,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_Roles_CreatedDate DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.Departments (
    DepartmentID INT IDENTITY(1,1) CONSTRAINT PK_Departments PRIMARY KEY,
    DepartmentName NVARCHAR(100) NOT NULL CONSTRAINT UQ_Departments_Name UNIQUE,
    DepartmentCode NVARCHAR(20) NOT NULL CONSTRAINT UQ_Departments_Code UNIQUE,
    [Description] NVARCHAR(255) NULL,
    IsArchived BIT NOT NULL CONSTRAINT DF_Departments_IsArchived DEFAULT 0
);

CREATE TABLE dbo.Users (
    UserID INT IDENTITY(1,1) CONSTRAINT PK_Users PRIMARY KEY,
    RoleID INT NOT NULL,
    FullName NVARCHAR(150) NOT NULL,
    Email NVARCHAR(150) NOT NULL CONSTRAINT UQ_Users_Email UNIQUE,
    MobileNumber NVARCHAR(20) NULL CONSTRAINT UQ_Users_MobileNumber UNIQUE,
    PasswordHash NVARCHAR(MAX) NOT NULL,
    EmailVerified BIT NOT NULL CONSTRAINT DF_Users_EmailVerified DEFAULT 0,
    IsActive BIT NOT NULL CONSTRAINT DF_Users_IsActive DEFAULT 1,
    FailedLoginCount INT NOT NULL CONSTRAINT DF_Users_FailedLoginCount DEFAULT 0,
    LockoutEnd DATETIME2 NULL,
    LastLogin DATETIME2 NULL,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_Users_CreatedDate DEFAULT SYSUTCDATETIME(),
    UpdatedDate DATETIME2 NULL,
    ArchivedDate DATETIME2 NULL,
    CONSTRAINT FK_Users_Roles FOREIGN KEY (RoleID) REFERENCES dbo.Roles(RoleID)
);

CREATE TABLE dbo.Companies (
    CompanyID INT IDENTITY(1,1) CONSTRAINT PK_Companies PRIMARY KEY,
    CompanyName NVARCHAR(150) NOT NULL CONSTRAINT UQ_Companies_Name UNIQUE,
    Industry NVARCHAR(100) NULL,
    Website NVARCHAR(255) NULL,
    Headquarters NVARCHAR(150) NULL,
    CompanyDescription NVARCHAR(MAX) NULL,
    LogoPath NVARCHAR(500) NULL,
    IsVerified BIT NOT NULL CONSTRAINT DF_Companies_IsVerified DEFAULT 0,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_Companies_CreatedDate DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.Students (
    StudentID INT IDENTITY(1,1) CONSTRAINT PK_Students PRIMARY KEY,
    UserID INT NOT NULL CONSTRAINT UQ_Students_UserID UNIQUE,
    EnrollmentNumber NVARCHAR(30) NOT NULL CONSTRAINT UQ_Students_Enrollment UNIQUE,
    DepartmentID INT NOT NULL,
    Semester TINYINT NOT NULL,
    PassingYear SMALLINT NOT NULL,
    CGPA DECIMAL(3,2) NOT NULL,
    ActiveBacklogs SMALLINT NOT NULL CONSTRAINT DF_Students_ActiveBacklogs DEFAULT 0,
    IsVerified BIT NOT NULL CONSTRAINT DF_Students_IsVerified DEFAULT 0,
    PlacementStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_Students_PlacementStatus DEFAULT 'Unplaced',
    CONSTRAINT CK_Students_Semester CHECK (Semester BETWEEN 1 AND 8),
    CONSTRAINT CK_Students_CGPA CHECK (CGPA BETWEEN 0 AND 10),
    CONSTRAINT CK_Students_ActiveBacklogs CHECK (ActiveBacklogs >= 0),
    CONSTRAINT FK_Students_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
    CONSTRAINT FK_Students_Departments FOREIGN KEY (DepartmentID) REFERENCES dbo.Departments(DepartmentID)
);

CREATE TABLE dbo.Recruiters (
    RecruiterID INT IDENTITY(1,1) CONSTRAINT PK_Recruiters PRIMARY KEY,
    UserID INT NOT NULL CONSTRAINT UQ_Recruiters_UserID UNIQUE,
    CompanyID INT NOT NULL,
    Designation NVARCHAR(100) NULL,
    ApprovalStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_Recruiters_ApprovalStatus DEFAULT 'Pending',
    ApprovedByUserID INT NULL,
    ApprovedDate DATETIME2 NULL,
    CONSTRAINT CK_Recruiters_ApprovalStatus CHECK (ApprovalStatus IN ('Pending', 'Approved', 'Rejected', 'Suspended')),
    CONSTRAINT FK_Recruiters_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
    CONSTRAINT FK_Recruiters_Companies FOREIGN KEY (CompanyID) REFERENCES dbo.Companies(CompanyID),
    CONSTRAINT FK_Recruiters_ApprovedBy FOREIGN KEY (ApprovedByUserID) REFERENCES dbo.Users(UserID)
);

CREATE TABLE dbo.Skills (
    SkillID INT IDENTITY(1,1) CONSTRAINT PK_Skills PRIMARY KEY,
    SkillName NVARCHAR(100) NOT NULL CONSTRAINT UQ_Skills_Name UNIQUE,
    SkillCategory NVARCHAR(50) NOT NULL,
    [Description] NVARCHAR(255) NULL,
    IsActive BIT NOT NULL CONSTRAINT DF_Skills_IsActive DEFAULT 1
);

CREATE TABLE dbo.Resumes (
    ResumeID INT IDENTITY(1,1) CONSTRAINT PK_Resumes PRIMARY KEY,
    StudentID INT NOT NULL,
    FileName NVARCHAR(255) NOT NULL,
    StorageKey NVARCHAR(500) NOT NULL,
    FileType NVARCHAR(10) NOT NULL,
    FileSizeKB INT NOT NULL,
    VersionNumber INT NOT NULL,
    IsActive BIT NOT NULL CONSTRAINT DF_Resumes_IsActive DEFAULT 0,
    MalwareScanStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_Resumes_MalwareScanStatus DEFAULT 'Pending',
    UploadedDate DATETIME2 NOT NULL CONSTRAINT DF_Resumes_UploadedDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_Resumes_FileType CHECK (FileType IN ('PDF', 'DOCX')),
    CONSTRAINT CK_Resumes_FileSize CHECK (FileSizeKB > 0 AND FileSizeKB <= 10240),
    CONSTRAINT CK_Resumes_Version CHECK (VersionNumber > 0),
    CONSTRAINT FK_Resumes_Students FOREIGN KEY (StudentID) REFERENCES dbo.Students(StudentID),
    CONSTRAINT UQ_Resumes_StudentVersion UNIQUE (StudentID, VersionNumber)
);
CREATE UNIQUE INDEX UX_Resumes_OneActivePerStudent ON dbo.Resumes(StudentID) WHERE IsActive = 1;

CREATE TABLE dbo.ResumeAnalyses (
    AnalysisID INT IDENTITY(1,1) CONSTRAINT PK_ResumeAnalyses PRIMARY KEY,
    ResumeID INT NOT NULL,
    ATSScore DECIMAL(5,2) NOT NULL,
    ResumeQualityScore DECIMAL(5,2) NOT NULL,
    ExtractedSkillsJson NVARCHAR(MAX) NULL,
    MissingSkillsJson NVARCHAR(MAX) NULL,
    ImprovementSuggestionsJson NVARCHAR(MAX) NULL,
    ModelVersion NVARCHAR(50) NOT NULL,
    AnalysisDate DATETIME2 NOT NULL CONSTRAINT DF_ResumeAnalyses_AnalysisDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_ResumeAnalyses_ATS CHECK (ATSScore BETWEEN 0 AND 100),
    CONSTRAINT CK_ResumeAnalyses_Quality CHECK (ResumeQualityScore BETWEEN 0 AND 100),
    CONSTRAINT FK_ResumeAnalyses_Resumes FOREIGN KEY (ResumeID) REFERENCES dbo.Resumes(ResumeID)
);

CREATE TABLE dbo.StudentSkills (
    StudentSkillID INT IDENTITY(1,1) CONSTRAINT PK_StudentSkills PRIMARY KEY,
    StudentID INT NOT NULL,
    SkillID INT NOT NULL,
    ProficiencyLevel NVARCHAR(20) NULL,
    Verified BIT NOT NULL CONSTRAINT DF_StudentSkills_Verified DEFAULT 0,
    CONSTRAINT FK_StudentSkills_Students FOREIGN KEY (StudentID) REFERENCES dbo.Students(StudentID),
    CONSTRAINT FK_StudentSkills_Skills FOREIGN KEY (SkillID) REFERENCES dbo.Skills(SkillID),
    CONSTRAINT UQ_StudentSkills UNIQUE (StudentID, SkillID)
);

CREATE TABLE dbo.Jobs (
    JobID INT IDENTITY(1,1) CONSTRAINT PK_Jobs PRIMARY KEY,
    RecruiterID INT NOT NULL,
    JobTitle NVARCHAR(150) NOT NULL,
    JobDescription NVARCHAR(MAX) NOT NULL,
    EmploymentType NVARCHAR(50) NOT NULL,
    [Location] NVARCHAR(100) NULL,
    SalaryPackage DECIMAL(10,2) NULL,
    MinimumCGPA DECIMAL(3,2) NULL,
    MaximumBacklogs SMALLINT NOT NULL CONSTRAINT DF_Jobs_MaximumBacklogs DEFAULT 0,
    ApplicationDeadline DATETIME2 NOT NULL,
    JobStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_Jobs_JobStatus DEFAULT 'Draft',
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_Jobs_CreatedDate DEFAULT SYSUTCDATETIME(),
    UpdatedDate DATETIME2 NULL,
    CONSTRAINT CK_Jobs_Salary CHECK (SalaryPackage IS NULL OR SalaryPackage > 0),
    CONSTRAINT CK_Jobs_CGPA CHECK (MinimumCGPA IS NULL OR MinimumCGPA BETWEEN 0 AND 10),
    CONSTRAINT CK_Jobs_Backlogs CHECK (MaximumBacklogs >= 0),
    CONSTRAINT CK_Jobs_Status CHECK (JobStatus IN ('Draft', 'Open', 'Closed', 'Archived')),
    CONSTRAINT FK_Jobs_Recruiters FOREIGN KEY (RecruiterID) REFERENCES dbo.Recruiters(RecruiterID)
);
CREATE INDEX IX_Jobs_StatusDeadline ON dbo.Jobs(JobStatus, ApplicationDeadline);

CREATE TABLE dbo.JobSkills (
    JobID INT NOT NULL,
    SkillID INT NOT NULL,
    IsRequired BIT NOT NULL CONSTRAINT DF_JobSkills_IsRequired DEFAULT 1,
    Weight DECIMAL(5,2) NULL,
    CONSTRAINT PK_JobSkills PRIMARY KEY (JobID, SkillID),
    CONSTRAINT FK_JobSkills_Jobs FOREIGN KEY (JobID) REFERENCES dbo.Jobs(JobID),
    CONSTRAINT FK_JobSkills_Skills FOREIGN KEY (SkillID) REFERENCES dbo.Skills(SkillID)
);

CREATE TABLE dbo.Applications (
    ApplicationID INT IDENTITY(1,1) CONSTRAINT PK_Applications PRIMARY KEY,
    StudentID INT NOT NULL,
    JobID INT NOT NULL,
    ResumeID INT NULL,
    ApplicationStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_Applications_Status DEFAULT 'Applied',
    AppliedDate DATETIME2 NOT NULL CONSTRAINT DF_Applications_AppliedDate DEFAULT SYSUTCDATETIME(),
    UpdatedDate DATETIME2 NOT NULL CONSTRAINT DF_Applications_UpdatedDate DEFAULT SYSUTCDATETIME(),
    RecruiterNotes NVARCHAR(MAX) NULL,
    CONSTRAINT CK_Applications_Status CHECK (ApplicationStatus IN ('Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected', 'Offer Released', 'Accepted', 'Declined')),
    CONSTRAINT FK_Applications_Students FOREIGN KEY (StudentID) REFERENCES dbo.Students(StudentID),
    CONSTRAINT FK_Applications_Jobs FOREIGN KEY (JobID) REFERENCES dbo.Jobs(JobID),
    CONSTRAINT FK_Applications_Resumes FOREIGN KEY (ResumeID) REFERENCES dbo.Resumes(ResumeID),
    CONSTRAINT UQ_Applications_StudentJob UNIQUE (StudentID, JobID)
);
CREATE INDEX IX_Applications_JobStatus ON dbo.Applications(JobID, ApplicationStatus);

CREATE TABLE dbo.Interviews (
    InterviewID INT IDENTITY(1,1) CONSTRAINT PK_Interviews PRIMARY KEY,
    ApplicationID INT NOT NULL,
    InterviewRound NVARCHAR(50) NOT NULL,
    InterviewMode NVARCHAR(30) NOT NULL,
    ScheduledDateTime DATETIME2 NOT NULL,
    Venue NVARCHAR(255) NULL,
    Instructions NVARCHAR(MAX) NULL,
    Result NVARCHAR(30) NOT NULL CONSTRAINT DF_Interviews_Result DEFAULT 'Pending',
    CONSTRAINT CK_Interviews_Mode CHECK (InterviewMode IN ('Online', 'Offline', 'Hybrid')),
    CONSTRAINT CK_Interviews_Result CHECK (Result IN ('Pending', 'Passed', 'Failed', 'Absent')),
    CONSTRAINT FK_Interviews_Applications FOREIGN KEY (ApplicationID) REFERENCES dbo.Applications(ApplicationID)
);

CREATE TABLE dbo.OfferLetters (
    OfferID INT IDENTITY(1,1) CONSTRAINT PK_OfferLetters PRIMARY KEY,
    InterviewID INT NOT NULL CONSTRAINT UQ_OfferLetters_InterviewID UNIQUE,
    StorageKey NVARCHAR(500) NOT NULL,
    SalaryOffered DECIMAL(10,2) NOT NULL,
    JoiningDate DATE NULL,
    OfferStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_OfferLetters_Status DEFAULT 'Pending',
    IssuedDate DATETIME2 NOT NULL CONSTRAINT DF_OfferLetters_IssuedDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_OfferLetters_Salary CHECK (SalaryOffered > 0),
    CONSTRAINT CK_OfferLetters_Status CHECK (OfferStatus IN ('Pending', 'Accepted', 'Declined', 'Withdrawn')),
    CONSTRAINT FK_OfferLetters_Interviews FOREIGN KEY (InterviewID) REFERENCES dbo.Interviews(InterviewID)
);

CREATE TABLE dbo.PlacementDrives (
    PlacementDriveID INT IDENTITY(1,1) CONSTRAINT PK_PlacementDrives PRIMARY KEY,
    CompanyID INT NOT NULL,
    DriveName NVARCHAR(150) NOT NULL,
    DriveType NVARCHAR(50) NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    Venue NVARCHAR(255) NULL,
    MinimumCGPA DECIMAL(3,2) NULL,
    MaximumBacklogs SMALLINT NOT NULL CONSTRAINT DF_PlacementDrives_MaxBacklogs DEFAULT 0,
    [Description] NVARCHAR(MAX) NULL,
    IsArchived BIT NOT NULL CONSTRAINT DF_PlacementDrives_IsArchived DEFAULT 0,
    CreatedByUserID INT NOT NULL,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_PlacementDrives_CreatedDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_PlacementDrives_Dates CHECK (EndDate >= StartDate),
    CONSTRAINT CK_PlacementDrives_CGPA CHECK (MinimumCGPA IS NULL OR MinimumCGPA BETWEEN 0 AND 10),
    CONSTRAINT FK_PlacementDrives_Companies FOREIGN KEY (CompanyID) REFERENCES dbo.Companies(CompanyID),
    CONSTRAINT FK_PlacementDrives_CreatedBy FOREIGN KEY (CreatedByUserID) REFERENCES dbo.Users(UserID)
);

CREATE TABLE dbo.Notifications (
    NotificationID BIGINT IDENTITY(1,1) CONSTRAINT PK_Notifications PRIMARY KEY,
    UserID INT NOT NULL,
    Title NVARCHAR(150) NOT NULL,
    [Message] NVARCHAR(MAX) NOT NULL,
    NotificationType NVARCHAR(50) NOT NULL,
    IsRead BIT NOT NULL CONSTRAINT DF_Notifications_IsRead DEFAULT 0,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_Notifications_CreatedDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Notifications_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID)
);
CREATE INDEX IX_Notifications_UserUnread ON dbo.Notifications(UserID, IsRead, CreatedDate DESC);

CREATE TABLE dbo.AIModels (
    ModelID INT IDENTITY(1,1) CONSTRAINT PK_AIModels PRIMARY KEY,
    ModelName NVARCHAR(100) NOT NULL,
    [Version] NVARCHAR(50) NOT NULL,
    Accuracy DECIMAL(5,2) NULL,
    ModelStatus NVARCHAR(30) NOT NULL CONSTRAINT DF_AIModels_Status DEFAULT 'Inactive',
    DeployedDate DATETIME2 NULL,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_AIModels_CreatedDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_AIModels_Accuracy CHECK (Accuracy IS NULL OR Accuracy BETWEEN 0 AND 100),
    CONSTRAINT CK_AIModels_Status CHECK (ModelStatus IN ('Active', 'Inactive', 'Archived')),
    CONSTRAINT UQ_AIModels_NameVersion UNIQUE (ModelName, [Version])
);

CREATE TABLE dbo.AuditLogs (
    AuditID BIGINT IDENTITY(1,1) CONSTRAINT PK_AuditLogs PRIMARY KEY,
    UserID INT NULL,
    Activity NVARCHAR(255) NOT NULL,
    EntityType NVARCHAR(100) NULL,
    EntityID NVARCHAR(100) NULL,
    IPAddress NVARCHAR(45) NULL,
    CorrelationID UNIQUEIDENTIFIER NULL,
    [Status] NVARCHAR(30) NOT NULL,
    DetailsJson NVARCHAR(MAX) NULL,
    CreatedDate DATETIME2 NOT NULL CONSTRAINT DF_AuditLogs_CreatedDate DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_AuditLogs_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID)
);
CREATE INDEX IX_AuditLogs_CreatedDate ON dbo.AuditLogs(CreatedDate DESC);
CREATE INDEX IX_AuditLogs_UserDate ON dbo.AuditLogs(UserID, CreatedDate DESC);

INSERT INTO dbo.Roles (RoleName, [Description]) VALUES
    ('Student', 'Student placement portal user'),
    ('Recruiter', 'Approved company hiring representative'),
    ('TPO', 'Training and Placement Officer'),
    ('Administrator', 'Platform administrator');
