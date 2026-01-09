'use client';
import { useState, useEffect, useRef, ChangeEvent } from 'react';
import {
    CUSTOMER_TYPES,
    PROPERTY_TYPE_1_OPTIONS,
    PROPERTY_TYPE_2_OPTIONS,
    PROPERTY_TITLE_OPTIONS,
    MORTGAGE_TYPE_OPTIONS,
    MSM_STATUS_OPTIONS,
    RELIGION_OPTIONS,
    CATEGORY_OPTIONS,
    EMPLOYMENT_DATA
} from '../app/dropdownData';

export interface RowData {
    id: string;
    lan: string;
    customerName: string;
    initials: string;
    initialsColor: string;
    role: string;
    applicationNumber: string;
    customerType: string;
    uanUrn: string;
    propertyType1: string;
    propertyType2: string;
    propertyTitle: string;
    mortgageType: string;
    businessTurnover: string;
    householdIncome: string;
    obligations: string;
    foir: string;
    msmStatus: string; // Micro/ medium/ small
    employmentType: string;
    industry: string;
    subIndustry: string;
    occupation: string;
    religion: string;
    category: string;
    // App specific fields
    status: 'missing' | 'complete';
    missingCount?: number;
    missingFields?: string[];
    lastUpdated: string;
}

function Cell({ children, className = '', readOnly = false }: { children?: React.ReactNode, className?: string, readOnly?: boolean }) {
    if (readOnly) {
        return <div className={`worksheet-cell readonly flex items-center justify-center py-3 px-2 ${className}`}>{children}</div>;
    }

    return (
        <div className={`worksheet-cell relative group flex items-center justify-center py-3 px-2 ${className}`}>
            {children}
        </div>
    );
}

function Row({ row }: { row: RowData }) {
    // State for all editable fields
    const [formData, setFormData] = useState({
        customerType: row.customerType,
        uanUrn: row.uanUrn,
        propertyType1: row.propertyType1,
        propertyType2: row.propertyType2,
        propertyTitle: row.propertyTitle,
        mortgageType: row.mortgageType,
        businessTurnover: row.businessTurnover,
        householdIncome: row.householdIncome,
        obligations: row.obligations,
        foir: row.foir ? row.foir.replace('%', '') : '',
        msmStatus: row.msmStatus,
        religion: row.religion,
        category: row.category,
    });

    const [employmentType, setEmploymentType] = useState(row.employmentType);
    const [industry, setIndustry] = useState(row.industry);
    const [subIndustry, setSubIndustry] = useState(row.subIndustry);
    const [occupation, setOccupation] = useState(row.occupation);

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Derived options based on selections
    const industryOptions = employmentType && EMPLOYMENT_DATA[employmentType as keyof typeof EMPLOYMENT_DATA]
        ? Object.keys(EMPLOYMENT_DATA[employmentType as keyof typeof EMPLOYMENT_DATA])
        : [];

    const subIndustryOptions = employmentType && industry && EMPLOYMENT_DATA[employmentType as keyof typeof EMPLOYMENT_DATA]
        // @ts-ignore
        && EMPLOYMENT_DATA[employmentType][industry]
        // @ts-ignore
        ? Object.keys(EMPLOYMENT_DATA[employmentType][industry])
        : [];

    const occupationOptions = employmentType && industry && subIndustry && EMPLOYMENT_DATA[employmentType as keyof typeof EMPLOYMENT_DATA]
        // @ts-ignore
        && EMPLOYMENT_DATA[employmentType][industry]
        // @ts-ignore
        && EMPLOYMENT_DATA[employmentType][industry][subIndustry]
        // @ts-ignore
        ? EMPLOYMENT_DATA[employmentType][industry][subIndustry]
        : [];

    const handleEmploymentChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const newVal = e.target.value;
        setEmploymentType(newVal);
        setIndustry('');
        setSubIndustry('');
        setOccupation('');
    };

    const handleIndustryChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const newVal = e.target.value;
        setIndustry(newVal);
        setSubIndustry('');
        setOccupation('');
    };

    const handleSubIndustryChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const newVal = e.target.value;
        setSubIndustry(newVal);
        setOccupation('');
    };

    const handleInputChange = (field: keyof typeof formData) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    };

    const formatIndianNumber = (val: string) => {
        const x = val.replace(/[^0-9]/g, '');
        if (!x) return '';
        const lastThree = x.substring(x.length - 3);
        const otherNumbers = x.substring(0, x.length - 3);
        if (otherNumbers !== '')
            return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
        return lastThree;
    };

    const handleNumberChange = (field: keyof typeof formData) => (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        const formatted = formatIndianNumber(val);
        setFormData(prev => ({ ...prev, [field]: formatted }));
    };

    const handleNumericInputChange = (field: keyof typeof formData) => (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, '');
        setFormData(prev => ({ ...prev, [field]: val }));
    };

    const handleFOIRChange = (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, '');
        setFormData(prev => ({ ...prev, foir: val }));
    };

    const getCellClass = (value: string) => {
        const baseClass = "border-r border-slate-200 transition-all duration-200";
        return !value ? `${baseClass} bg-yellow-50 shadow-[inset_0_0_0_2px_#facc15]` : baseClass;
    };

    const inputClass = "text-xs w-full h-full outline-none bg-transparent cursor-pointer font-medium text-slate-600 text-center";

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            console.log("File selected:", file.name);
            // Handle file upload logic here
        }
    };

    const handleSave = () => {
        console.log("Saving row:", { ...row, ...formData, employmentType, industry, subIndustry, occupation });
        // Implement save logic
    };

    return (
        <div className="worksheet-row grid grid-cols-[180px_160px_240px_160px_160px_160px_160px_160px_160px_160px_160px_100px_160px_160px_160px_160px_160px_160px_160px_160px_140px_180px_100px] transition-colors hover:bg-slate-50 border-b border-slate-100">
            <Cell readOnly className="frozen-col frozen-col-1 font-semibold text-slate-700 shadow-active font-mono text-xs border-r border-slate-200">{row.lan}</Cell>
            <Cell readOnly className="frozen-col frozen-col-2 shadow-active text-slate-500 font-mono text-xs border-r border-slate-200">{row.applicationNumber}</Cell>
            <Cell className="frozen-col frozen-col-3 shadow-active border-r border-slate-200">
                <div className="text-center">
                    <div className="font-semibold text-slate-700 text-sm">{row.customerName}</div>
                    <div className="text-[10px] text-slate-400">{row.role}</div>
                </div>
            </Cell>
            <Cell className={getCellClass(formData.customerType)}>
                <select className={inputClass} value={formData.customerType} onChange={handleInputChange('customerType')}>
                    <option value="">Select</option>
                    {CUSTOMER_TYPES.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            {/* UAN/URN Moved from here */}
            <Cell className={getCellClass(formData.propertyType1)}>
                <select className={inputClass} value={formData.propertyType1} onChange={handleInputChange('propertyType1')}>
                    <option value="">Select</option>
                    {PROPERTY_TYPE_1_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(formData.propertyType2)}>
                <select className={inputClass} value={formData.propertyType2} onChange={handleInputChange('propertyType2')}>
                    <option value="">Select</option>
                    {PROPERTY_TYPE_2_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(formData.propertyTitle)}>
                <select className={inputClass} value={formData.propertyTitle} onChange={handleInputChange('propertyTitle')}>
                    <option value="">Select</option>
                    {PROPERTY_TITLE_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(formData.mortgageType)}>
                <select className={inputClass} value={formData.mortgageType} onChange={handleInputChange('mortgageType')}>
                    <option value="">Select</option>
                    {MORTGAGE_TYPE_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(formData.businessTurnover)}><input type="text" value={formData.businessTurnover} onChange={handleNumberChange('businessTurnover')} placeholder="Turnover" className={inputClass} /></Cell>
            <Cell className={getCellClass(formData.householdIncome)}><input type="text" value={formData.householdIncome} onChange={handleNumberChange('householdIncome')} placeholder="Income" className={inputClass} /></Cell>
            <Cell className={getCellClass(formData.obligations)}><input type="text" value={formData.obligations} onChange={handleNumberChange('obligations')} placeholder="Obligations" className={inputClass} /></Cell>
            <Cell className={getCellClass(formData.foir)}>
                <div className="flex items-center justify-center w-full h-full">
                    <input
                        type="text"
                        value={formData.foir}
                        onChange={handleFOIRChange}
                        placeholder="0"
                        className="text-xs w-1/2 h-full outline-none bg-transparent cursor-pointer font-medium text-slate-600 text-right pr-1"
                    />
                    <span className="text-xs font-medium text-slate-600">%</span>
                </div>
            </Cell>
            <Cell className={getCellClass(formData.msmStatus)}>
                <select className={inputClass} value={formData.msmStatus} onChange={handleInputChange('msmStatus')}>
                    <option value="">Select</option>
                    {MSM_STATUS_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>

            {/* Dependent Dropdowns */}
            <Cell className={getCellClass(employmentType)}>
                <select
                    className={inputClass}
                    value={employmentType}
                    onChange={handleEmploymentChange}
                >
                    <option value="">Select</option>
                    {Object.keys(EMPLOYMENT_DATA).map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(industry)}>
                <select
                    className={inputClass}
                    value={industry}
                    onChange={handleIndustryChange}
                    disabled={!employmentType}
                >
                    <option value="">Select</option>
                    {industryOptions.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(subIndustry)}>
                <select
                    className={inputClass}
                    value={subIndustry}
                    onChange={handleSubIndustryChange}
                    disabled={!industry}
                >
                    <option value="">Select</option>
                    {subIndustryOptions.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(occupation)}>
                <select
                    className={inputClass}
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    disabled={!subIndustry}
                >
                    <option value="">Select</option>
                    {occupationOptions.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>

            <Cell className={getCellClass(formData.religion)}>
                <select className={inputClass} value={formData.religion} onChange={handleInputChange('religion')}>
                    <option value="">Select</option>
                    {RELIGION_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>
            <Cell className={getCellClass(formData.category)}>
                <select className={inputClass} value={formData.category} onChange={handleInputChange('category')}>
                    <option value="">Select</option>
                    {CATEGORY_OPTIONS.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </Cell>

            {/* UAN/URN Moved here */}
            <Cell className={getCellClass(formData.uanUrn)}><input type="text" value={formData.uanUrn} onChange={handleNumericInputChange('uanUrn')} placeholder="UAN/URN" className={inputClass} /></Cell>

            <Cell readOnly className="text-center border-r border-slate-200">
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                <button onClick={handleUploadClick} className="px-3 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-lg hover:bg-indigo-100 transition-colors border border-indigo-100 flex items-center gap-1 mx-auto">
                    <i className="fa-solid fa-cloud-arrow-up"></i> Upload
                </button>
            </Cell>
            <Cell readOnly className="text-[10px] text-slate-400 font-medium border-r border-slate-200">{row.lastUpdated}</Cell>
            <Cell readOnly className="text-center">
                <button onClick={handleSave} className="px-3 py-1.5 bg-emerald-500 text-white text-[10px] font-bold rounded-lg shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all hover:-translate-y-0.5">
                    Save
                </button>
            </Cell>
        </div>
    );
}

export default function Worksheet({ data }: { data: RowData[] }) {
    return (
        <main id="worksheet-container" className="px-8 py-6 pb-32">
            <div className="max-w-[1600px] mx-auto">
                <div className="worksheet-container">

                    {/* Scrollable Container */}
                    <div className="overflow-x-auto custom-scrollbar">
                        <div style={{ minWidth: '3540px' }}>

                            {/* Column Headers (Sticky) */}
                            <div className="grid grid-cols-[180px_160px_240px_160px_160px_160px_160px_160px_160px_160px_160px_100px_160px_160px_160px_160px_160px_160px_160px_160px_140px_180px_100px] bg-slate-50 border-b border-slate-200 sticky top-0 z-30 shadow-sm">
                                <div className="worksheet-header frozen-col frozen-col-1 shadow-active border-r border-slate-200 flex items-center justify-center text-center">Loan Account Number</div>
                                <div className="worksheet-header frozen-col frozen-col-2 shadow-active border-r border-slate-200 flex items-center justify-center text-center">Loan App No.</div>
                                <div className="worksheet-header frozen-col frozen-col-3 shadow-active border-r border-slate-200 flex items-center justify-center text-center">Customer Name</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Customer Type</div>
                                {/* UAN/URN Moved from here */}
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Property Type 1</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Property Type 2</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Property Title</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Mortgage Type</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Business Turnover</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Household Income</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Obligations</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">FOIR</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">MSM Status</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Employment Type</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Industry</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Sub Industry</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Occupation</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Religion</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Category</div>
                                {/* UAN/URN Moved here */}
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">UAN / URN</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Upload</div>
                                <div className="worksheet-header border-r border-slate-200 flex items-center justify-center text-center">Last Updated</div>
                                <div className="worksheet-header flex items-center justify-center text-center">Action</div>
                            </div>

                            {data.map((row) => (
                                <Row key={row.id} row={row} />
                            ))}

                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
