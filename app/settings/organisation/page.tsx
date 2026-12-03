"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Sidebar } from "@/components/sidebar"
import { TopNavigation } from "@/components/top-navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { ScrollingDatePicker } from "@/components/ui/scrolling-date-picker"

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Plus,
  ChevronDown,
  Building2, 
  School, 
  Settings,
  Pencil,
  ChevronRight,
  ArrowLeft,
  Trash2,
  Search,
  Unlink,
  AlertTriangle,
  FileText
} from "lucide-react"

import { PanTable, type PanByIntake } from "@/components/pan-table"

function formatFileSize(bytes?: number) {
  if (!bytes) return ""
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// MAT and School data structure
interface SchoolData {
  id: string
  urn: string
  name: string
  abbreviation: string
  headTeacher: string
  phase?: string
  address: string
  phone: string
  email: string
  logo: string
  reportTemplateName?: string
  reportTemplateSize?: number
  primaryColor: string
  secondaryColor: string
  powerBiLoginEmail?: string
  matId?: string
  createdDate: string
  expiryDate: string
  localAuthority?: string
  ageRange?: string
  phaseOfEducation?: string
  academyTrust?: string
  dateJoinedTrust?: string
  gender?: string
  dfeNumber?: string
  ukprn?: string
  website?: string
  religiousCharacter?: string
  diocese?: string
  nurseryProvision?: string
  sixthFormProvision?: string
  schoolPan?: string
  panByIntake?: PanByIntake
}

interface MATData {
  id: string
  name: string
  abbreviation: string
  ceo: string
  address: string
  phone: string
  email: string
  logo: string
  reportTemplateName?: string
  reportTemplateSize?: number
  primaryColor: string
  secondaryColor: string
  powerBiLoginEmail?: string
  createdDate: string
  expiryDate: string
  schools: SchoolData[]
}

// Sample data
const initialMATs: MATData[] = [
  {
    id: "mat-1",
    name: "St Clare Catholic Multi Academy Trust",
    abbreviation: "SCMAT",
    ceo: "Dr. Sarah Mitchell",
    address: "123 Trust House, Liverpool, L1 1AA",
    phone: "0151 123 4567",
    email: "admin@stclaremat.org",
    logo: "/placeholder.svg",
    primaryColor: "#33295e",
    secondaryColor: "#4A90D9",
    powerBiLoginEmail: "reports@stclaremat.org",
    createdDate: "2021-03-15",
    expiryDate: "2027-03-15",
    schools: [
      {
        id: "school-1",
        urn: "138337",
        name: "All Saints' Catholic High School",
        abbreviation: "ASHS",
        headTeacher: "Mr. James Wilson",
        phase: "Secondary",
        address: "School Lane, Liverpool, L2 2BB",
        phone: "0151 234 5678",
        email: "office@allsaints.org",
        logo: "/placeholder.svg",
        primaryColor: "#33295e",
        secondaryColor: "#4A90D9",
        powerBiLoginEmail: "reports@allsaints.org",
        matId: "mat-1",
        createdDate: "2021-03-15",
        expiryDate: "2027-03-15",
      },
      {
        id: "school-2",
        urn: "140826",
        name: "Emmaus Catholic and CofE Primary School",
        abbreviation: "ECP",
        headTeacher: "Mrs. Helen Brown",
        phase: "Primary",
        panByIntake: { "2026": 30, "2025": 30, "2024": 30, "2023": 28, "2022": 28, "2021": 28, "2020": 25 },
        address: "Church Road, Liverpool, L3 3CC",
        phone: "0151 345 6789",
        email: "office@emmaus.org",
        logo: "/placeholder.svg",
        primaryColor: "#33295e",
        secondaryColor: "#4A90D9",
        matId: "mat-1",
        createdDate: "2021-06-20",
        expiryDate: "2027-06-20",
      },
      {
        id: "school-3",
        urn: "138361",
        name: "Notre Dame High School",
        abbreviation: "NDHS",
        headTeacher: "Dr. Michael O'Connor",
        phase: "Secondary",
        address: "Notre Dame Drive, Liverpool, L4 4DD",
        phone: "0151 456 7890",
        email: "office@notredame.org",
        logo: "/placeholder.svg",
        primaryColor: "#2563eb",
        secondaryColor: "#60A5FA",
        powerBiLoginEmail: "reports@notredame.org",
        matId: "mat-1",
        createdDate: "2022-01-10",
        expiryDate: "2028-01-10",
      },
    ],
  },
  {
    id: "mat-2",
    name: "Holy Family Catholic Academy Trust",
    abbreviation: "HFCAT",
    ceo: "Mr. David Thompson",
    address: "456 Academy Way, Manchester, M1 1AA",
    phone: "0161 123 4567",
    email: "admin@holyfamilymat.org",
    logo: "/placeholder.svg",
    primaryColor: "#059669",
    secondaryColor: "#34D399",
    createdDate: "2020-09-01",
    expiryDate: "2026-09-01",
    schools: [
      {
        id: "school-4",
        urn: "140439",
        name: "Sacred Heart School",
        abbreviation: "SHS",
        headTeacher: "Mrs. Patricia Kelly",
        address: "Heart Lane, Manchester, M2 2BB",
        phone: "0161 234 5678",
        email: "office@sacredheart.org",
        logo: "/placeholder.svg",
        primaryColor: "#059669",
        secondaryColor: "#34D399",
        matId: "mat-2",
        createdDate: "2020-09-01",
        expiryDate: "2026-09-01",
      },
    ],
  },
]

// Standalone schools (not part of a MAT)
const initialStandaloneSchools: SchoolData[] = [
  {
    id: "standalone-1",
    urn: "148974",
    name: "St Alban's Catholic Primary and Nursery School",
    abbreviation: "SACPNS",
    headTeacher: "Mr. Robert Evans",
    address: "Alban Road, Leeds, LS1 1AA",
    phone: "0113 123 4567",
    email: "office@stalbans.org",
    logo: "/placeholder.svg",
    primaryColor: "#dc2626",
    secondaryColor: "#F87171",
    powerBiLoginEmail: "reports@stalbans.org",
    createdDate: "2019-04-12",
    expiryDate: "2025-04-12",
  },
  {
    id: "standalone-2",
    urn: "144606",
    name: "Holy Trinity Catholic and Church of England School",
    abbreviation: "HTCCE",
    headTeacher: "Mrs. Angela Davies",
    address: "Trinity Street, Birmingham, B1 1AA",
    phone: "0121 123 4567",
    email: "office@holytrinity.org",
    logo: "/placeholder.svg",
    primaryColor: "#7c3aed",
    secondaryColor: "#A78BFA",
    createdDate: "2022-08-30",
    expiryDate: "2028-08-30",
  },
]

export default function OrganisationPage() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const [mats, setMats] = useState<MATData[]>(initialMATs)
  const [standaloneSchools, setStandaloneSchools] = useState<SchoolData[]>(initialStandaloneSchools)
  const [selectedType, setSelectedType] = useState<"mat" | "school" | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerSearch, setPickerSearch] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [editingItem, setEditingItem] = useState<MATData | SchoolData | null>(null)
  const [drillDownSchoolId, setDrillDownSchoolId] = useState<string | null>(null)
  const [settingsTab, setSettingsTab] = useState<"subscription" | "basic" | "branding" | "powerbi">("subscription")
  const [activeSubscription, setActiveSubscription] = useState<"essentials" | "insight" | "enterprise" | null>(null)
  const [addons, setAddons] = useState<{ reportBuilder: boolean; ai: boolean }>({ reportBuilder: false, ai: false })
  const [reportBuilderUsers, setReportBuilderUsers] = useState(2)
  const [subscriptionSaved, setSubscriptionSaved] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [newOrgType, setNewOrgType] = useState<"mat" | "school">("school")
  const [newOrgName, setNewOrgName] = useState("")
  const [newOrgExpiry, setNewOrgExpiry] = useState("")
  const [schoolsDropdownOpen, setSchoolsDropdownOpen] = useState(false)
  const [schoolsSearch, setSchoolsSearch] = useState("")
  const [manageSchoolsOpen, setManageSchoolsOpen] = useState(false)
  const [manageSchoolsSearch, setManageSchoolsSearch] = useState("")
  const [deleteSchoolDialogOpen, setDeleteSchoolDialogOpen] = useState(false)
  const [schoolToDelete, setSchoolToDelete] = useState<SchoolData | null>(null)
  const [unlinkSchoolDialogOpen, setUnlinkSchoolDialogOpen] = useState(false)
  const [schoolToUnlink, setSchoolToUnlink] = useState<SchoolData | null>(null)
  
  // Power BI state
  const [powerBiActivated, setPowerBiActivated] = useState(false)
  const [powerBiWorkspaceName, setPowerBiWorkspaceName] = useState("")
  const [powerBiEmail, setPowerBiEmail] = useState("")
  const [powerBiPassword, setPowerBiPassword] = useState("")
  const [powerBiUsers, setPowerBiUsers] = useState<{id: string, email: string, name: string, workspaceEmail: string, password: string, invited?: boolean}[]>([
    { id: "1", email: "john.smith@stclaremat.org", name: "John Smith", workspaceEmail: "jsmith@stclare-pbi.onmicrosoft.com", password: "Sc@M4T2024!js" },
    { id: "2", email: "sarah.jones@stclaremat.org", name: "Sarah Jones", workspaceEmail: "sjones@stclare-pbi.onmicrosoft.com", password: "Sc@M4T2024!sj" },
  ])

  const generateWorkspaceEmail = (email: string) => {
    const namePart = email.split("@")[0].toLowerCase().replace(/[._]/g, "")
    return `${namePart}@stclare-pbi.onmicrosoft.com`
  }

  const generatePassword = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$"
    let password = "Sc@"
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleAddPowerBiUser = async () => {
    if (!newPowerBiUserEmail) return
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(newPowerBiUserEmail)) {
      setPowerBiUserError("Please enter a valid email address.")
      return
    }
    if (powerBiUsers.some(u => u.email === newPowerBiUserEmail)) {
      setPowerBiUserError("This user has already been added.")
      return
    }
    setAddingPowerBiUser(true)
    // Simulate auto-creating user account and sending invite email
    await new Promise(resolve => setTimeout(resolve, 1200))
    const namePart = newPowerBiUserEmail.split("@")[0]
    const name = namePart.replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    const workspaceEmail = generateWorkspaceEmail(newPowerBiUserEmail)
    const password = generatePassword()
    setPowerBiUsers(prev => [...prev, {
      id: Date.now().toString(),
      email: newPowerBiUserEmail,
      name,
      workspaceEmail,
      password,
      invited: true,
    }])
    setNewPowerBiUserEmail("")
    setAddingPowerBiUser(false)
  }
  const [newPowerBiUserEmail, setNewPowerBiUserEmail] = useState("")
  const [showPowerBiPassword, setShowPowerBiPassword] = useState(false)
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false)
  const [addingPowerBiUser, setAddingPowerBiUser] = useState(false)
  const [powerBiUserError, setPowerBiUserError] = useState("")

  // Get all schools (from MATs and standalone)
  const getAllSchools = (): SchoolData[] => {
    const matSchools = mats.flatMap(mat => mat.schools)
    return [...matSchools, ...standaloneSchools]
  }

  // Filter MATs and schools based on search
  const getFilteredMATs = () => {
    if (!pickerSearch) return mats
    const search = pickerSearch.toLowerCase()
    return mats.filter(mat => 
      mat.name.toLowerCase().includes(search)
    )
  }

  const getFilteredSchools = () => {
    const allSchools = getAllSchools()
    if (!pickerSearch) return allSchools
    const search = pickerSearch.toLowerCase()
    return allSchools.filter(school => 
      school.name.toLowerCase().includes(search) ||
      school.urn.toLowerCase().includes(search)
    )
  }

  const getFilteredMATSchools = () => {
    if (!selectedMAT) return []
    if (!schoolsSearch) return selectedMAT.schools
    const search = schoolsSearch.toLowerCase()
    return selectedMAT.schools.filter(school => 
      school.name.toLowerCase().includes(search) ||
      school.urn.toLowerCase().includes(search)
    )
  }

  const getSelectedData = (): MATData | SchoolData | null => {
    if (!selectedId) return null
    
    // If we're drilled down into a school within a MAT
    if (drillDownSchoolId && selectedType === "mat") {
      const mat = mats.find(m => m.id === selectedId)
      return mat?.schools.find(s => s.id === drillDownSchoolId) || null
    }
    
    if (selectedType === "mat") {
      return mats.find(m => m.id === selectedId) || null
    } else {
      return getAllSchools().find(s => s.id === selectedId) || null
    }
  }

  const getSelectedMAT = (): MATData | null => {
    if (selectedType === "mat") {
      return mats.find(m => m.id === selectedId) || null
    }
    return null
  }

  const handleDrillDownToSchool = (schoolId: string) => {
    setDrillDownSchoolId(schoolId)
  }

  const handleBackToMAT = () => {
    setDrillDownSchoolId(null)
  }

  const getParentMAT = (school: SchoolData): MATData | null => {
    if (!school.matId) return null
    return mats.find(m => m.id === school.matId) || null
  }

  const handleSelect = (type: "mat" | "school", id: string) => {
    setSelectedType(type)
    setSelectedId(id)
    setPickerOpen(false)
    setPickerSearch("") // Clear search when selecting
    setDrillDownSchoolId(null) // Reset drill down when selecting new item
  }

  const handleUnlinkSchool = () => {
    if (!drillDownSchoolId || !selectedId) return
    const mat = mats.find(m => m.id === selectedId)
    if (!mat) return
    const school = mat.schools.find(s => s.id === drillDownSchoolId)
    if (!school) return
    // Remove from MAT
    setMats(prev => prev.map(m =>
      m.id === selectedId
        ? { ...m, schools: m.schools.filter(s => s.id !== drillDownSchoolId) }
        : m
    ))
    // Add as standalone school with matId cleared
    setStandaloneSchools(prev => [...prev, { ...school, matId: undefined }])
    // Navigate back to MAT view
    setDrillDownSchoolId(null)
  }

  const handleEditClick = () => {
    const data = getSelectedData()
    if (data) {
      setEditingItem(JSON.parse(JSON.stringify(data)))
      setIsEditing(true)
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditingItem(null)
  }

  const handleOpenAddModal = () => {
    setNewOrgType("school")
    setNewOrgName("")
    setNewOrgExpiry("")
    setAddModalOpen(true)
  }

  const handleAddOrganisation = () => {
    // For now just close the modal - would save to backend in real app
    setAddModalOpen(false)
    setNewOrgName("")
    setNewOrgExpiry("")
  }

  const handleSaveEdit = () => {
    if (!editingItem) return

    // If editing a drilled-down school within a MAT
    if (drillDownSchoolId && selectedType === "mat") {
      const school = editingItem as SchoolData
      setMats(prev => prev.map(m => 
        m.id === selectedId 
          ? { ...m, schools: m.schools.map(s => s.id === school.id ? school : s) }
          : m
      ))
    } else if (selectedType === "mat") {
      setMats(prev => prev.map(m => 
        m.id === editingItem.id ? editingItem as MATData : m
      ))
    } else {
      const school = editingItem as SchoolData
      if (school.matId) {
        // School within a MAT
        setMats(prev => prev.map(m => 
          m.id === school.matId 
            ? { ...m, schools: m.schools.map(s => s.id === school.id ? school : s) }
            : m
        ))
      } else {
        // Standalone school
        setStandaloneSchools(prev => prev.map(s => 
          s.id === school.id ? school : s
        ))
      }
    }
    setIsEditing(false)
    setEditingItem(null)
  }

  const selectedData = getSelectedData()
  const selectedMAT = getSelectedMAT()
  const isViewingSchoolInMAT = selectedType === "mat" && drillDownSchoolId !== null
  const displayName = selectedData?.name || "Select an organisation"

  // An organisation is expired when its expiry date is in the past (before today).
  const isExpired = (() => {
    if (!selectedData?.expiryDate) return false
    const expiry = new Date(selectedData.expiryDate)
    if (isNaN(expiry.getTime())) return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return expiry < today
  })()

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <div className="p-4">
          <TopNavigation />
        </div>

        <div className="flex-1 px-4 pb-6 overflow-hidden">
          <Card>
            {/* Picker Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-4">
              <div className="relative">
                <button
                  onClick={() => setPickerOpen(!pickerOpen)}
                  className="flex items-center gap-3 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors min-w-[300px]"
                >
                  {selectedData ? (
                    <>
                      <span className="text-sm font-medium text-slate-900 flex-1 text-left truncate">
                        {displayName}
                      </span>
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {selectedType === "mat" ? "MAT" : "School"}
                      </span>
                      {isExpired && (
                        <span className="text-xs font-semibold text-red-700 bg-red-100 px-2 py-0.5 rounded uppercase tracking-wide">
                          Expired
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-sm text-slate-500 flex-1 text-left">
                      Select an organisation...
                    </span>
                  )}
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${pickerOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown */}
                {pickerOpen && (
                  <div className="absolute top-full left-0 mt-1 w-[400px] bg-white border border-slate-200 rounded-lg shadow-lg z-50 max-h-[400px] flex flex-col">
                    {/* Search Input */}
                    <div className="p-2 border-b">
                      <Input
                        placeholder="Search MATs or schools..."
                        value={pickerSearch}
                        onChange={(e) => setPickerSearch(e.target.value)}
                        className="h-9"
                        autoFocus
                      />
                    </div>
                    
                    <div className="overflow-auto flex-1">
                      {/* MATs Section */}
                      {getFilteredMATs().length > 0 && (
                        <>
                          <div className="p-2 border-b">
                            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider px-2">
                              Multi-Academy Trusts
                            </span>
                          </div>
                          {getFilteredMATs().map((mat) => (
                            <button
                              key={mat.id}
                              onClick={() => handleSelect("mat", mat.id)}
                              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                                selectedType === "mat" && selectedId === mat.id ? "bg-[#fd6d6d]" : "hover:bg-slate-50"
                              }`}
                            >
                              <span className={`text-sm flex-1 text-left truncate ${selectedType === "mat" && selectedId === mat.id ? "text-white font-medium" : "text-slate-900"}`}>
                                {mat.name}
                              </span>
                              <span className={`text-xs ${selectedType === "mat" && selectedId === mat.id ? "text-white" : "text-slate-500"}`}>
                                {mat.schools.length} schools
                              </span>
                            </button>
                          ))}
                        </>
                      )}

                      {/* Schools Section */}
                      {getFilteredSchools().length > 0 && (
                        <>
                          <div className="p-2 border-b border-t">
                            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider px-2">
                              Schools
                            </span>
                          </div>
                          {getFilteredSchools().map((school) => {
                            const parentMAT = getParentMAT(school)
                            return (
                              <button
                                key={school.id}
                                onClick={() => handleSelect("school", school.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                                  selectedType === "school" && selectedId === school.id ? "bg-[#fd6d6d]" : "hover:bg-slate-50"
                                }`}
                              >
                                <div className="flex-1 text-left min-w-0">
                                  <span className={`text-sm block truncate ${selectedType === "school" && selectedId === school.id ? "text-white font-medium" : "text-slate-900"}`}>
                                    {school.name}
                                  </span>
                                  {parentMAT && (
                                    <span className={`text-xs truncate block ${selectedType === "school" && selectedId === school.id ? "text-white" : "text-slate-500"}`}>
                                      {parentMAT.name}
                                    </span>
                                  )}
                                </div>
                              </button>
                            )
                          })}
                        </>
                      )}

                      {/* No results */}
                      {getFilteredMATs().length === 0 && getFilteredSchools().length === 0 && (
                        <div className="p-4 text-center text-sm text-slate-500">
                          No results found
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              {selectedData && (
                <button
                  onClick={() => {
                    setSelectedType(null)
                    setSelectedId(null)
                  }}
                  className="text-sm text-[#33295e] hover:underline"
                >
                  Clear Selection
                </button>
              )}
              </div>

              <div className="flex gap-2">
                {selectedData ? (
                  isEditing ? (
                    <>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleCancelEdit}
                        className="border-slate-300 text-slate-600"
                      >
                        Cancel
                      </Button>
                      <Button 
                        size="sm"
                        onClick={handleSaveEdit}
                        className="text-white"
                        style={{ backgroundColor: "#33295e" }}
                      >
                        Save
                      </Button>
                    </>
                  ) : (
                    <>
                      {selectedType === "mat" && !isViewingSchoolInMAT && (
                        <Button 
                          size="sm"
                          onClick={() => {
                            setManageSchoolsSearch("")
                            setManageSchoolsOpen(true)
                          }}
                          className="text-white"
                          style={{ backgroundColor: "#33295e" }}
                        >
                          Manage Schools
                        </Button>
                      )}
                      {isViewingSchoolInMAT && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setManageSchoolsSearch("")
                            setManageSchoolsOpen(true)
                          }}
                          className="text-white"
                          style={{ backgroundColor: "#33295e" }}
                        >
                          Manage Schools
                        </Button>
                      )}
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleEditClick}
                        className="border-slate-300 text-slate-600 hover:bg-[#33295e] hover:text-white hover:border-[#33295e] transition-colors"
                      >
                        <Pencil className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </>
                  )
                ) : (
                  <Button 
                    size="sm"
                    onClick={handleOpenAddModal}
                    className="text-white"
                    style={{ backgroundColor: "#33295e" }}
                  >
                    Add Organisation
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Content Card - Only shown when organisation is selected */}
          {selectedData && (
          <Card className="flex-1 flex flex-col mt-4">
            {/* Expired warning banner */}
            {isExpired && (
              <div className="flex items-start gap-3 px-4 py-3 bg-red-50 border-b border-red-200">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-800">
                    This {selectedType === "mat" ? "trust" : "organisation"} has expired
                  </p>
                  <p className="text-sm text-red-700">
                    {selectedData.name}&apos;s subscription expired on{" "}
                    {new Date(selectedData.expiryDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                    . Update the expiry date to restore access.
                  </p>
                </div>
              </div>
            )}
            {/* Schools Navigation Panel - shown when MAT is selected */}
            {selectedType === "mat" && selectedMAT && (
              <div className="px-4 py-3 border-b bg-slate-50">
                {isViewingSchoolInMAT ? (
                  /* Back to MAT navigation */
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleBackToMAT}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-slate-200 transition-colors text-sm text-slate-600"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to {selectedMAT.name}
                    </button>
                    <span className="text-slate-300">|</span>
                    <div className="flex items-center gap-2 text-sm text-slate-900">
                      <School className="w-4 h-4 text-slate-500" />
                      <span className="font-medium">{selectedData?.name}</span>
                    </div>
                  </div>
                ) : (
                  /* Schools list for drilling down */
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Schools in Trust ({selectedMAT.schools.length})
                      </span>
                    </div>
                    {selectedMAT.schools.length >= 3 ? (
                      /* Dropdown with search for large numbers */
                      <div className="relative">
                        <button
                          onClick={() => {
                            setSchoolsDropdownOpen(!schoolsDropdownOpen)
                            setSchoolsSearch("")
                          }}
                          className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-md hover:border-[#33295e] transition-colors text-sm text-slate-700 min-w-[250px]"
                        >
                          <School className="w-4 h-4 text-slate-400" />
                          <span className="flex-1 text-left">Select a school...</span>
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${schoolsDropdownOpen ? "rotate-180" : ""}`} />
                        </button>
                        {schoolsDropdownOpen && (
                          <div className="absolute top-full left-0 mt-1 w-[350px] bg-white border border-slate-200 rounded-lg shadow-lg z-50 max-h-[300px] flex flex-col">
                            <div className="p-2 border-b">
                              <Input
                                placeholder="Search schools..."
                                value={schoolsSearch}
                                onChange={(e) => setSchoolsSearch(e.target.value)}
                                className="h-8"
                                autoFocus
                              />
                            </div>
                            <div className="overflow-auto flex-1">
                              {getFilteredMATSchools().length > 0 ? (
                                getFilteredMATSchools().map((school) => (
                                  <button
                                    key={school.id}
                                    onClick={() => {
                                      handleDrillDownToSchool(school.id)
                                      setSchoolsDropdownOpen(false)
                                      setSchoolsSearch("")
                                    }}
                                    className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 transition-colors text-left"
                                  >
                                    <School className="w-4 h-4 text-slate-400" />
                                    <div className="flex-1 min-w-0">
                                      <span className="text-sm text-slate-900 block truncate">{school.name}</span>
                                      <span className="text-xs text-slate-500">URN: {school.urn}</span>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-300" />
                                  </button>
                                ))
                              ) : (
                                <div className="p-3 text-sm text-slate-500 text-center">No schools found</div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Chips for small numbers */
                      <div className="flex flex-wrap gap-2">
                        {selectedMAT.schools.map((school) => (
                          <button
                            key={school.id}
                            onClick={() => handleDrillDownToSchool(school.id)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-md hover:border-[#33295e] hover:bg-slate-50 transition-colors text-sm text-slate-700 group"
                          >
                            <School className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#33295e]" />
                            <span className="truncate max-w-[200px]">{school.name}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#33295e]" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Settings Tabs */}
            {selectedData && (
              <div className="px-4 flex border-b">
                <button
                  onClick={() => setSettingsTab("subscription")}
                  className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    settingsTab === "subscription"
                      ? "border-[#33295e] text-[#33295e]"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Subscription
                </button>
                <button
                  onClick={() => setSettingsTab("basic")}
                  className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    settingsTab === "basic"
                      ? "border-[#33295e] text-[#33295e]"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Basic Information
                </button>
                <button
                  onClick={() => setSettingsTab("branding")}
                  className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    settingsTab === "branding"
                      ? "border-[#33295e] text-[#33295e]"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Branding
                </button>
                <button
                  onClick={() => setSettingsTab("powerbi")}
                  className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    settingsTab === "powerbi"
                      ? "border-[#33295e] text-[#33295e]"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Power BI
                </button>
              </div>
            )}

            {/* Content */}
            <CardContent className="flex-1 overflow-auto p-6">
                <div className="max-w-3xl">
                  {/* Subscription Tab */}
                  {settingsTab === "subscription" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 mb-1">Subscription Plan</h3>
                        <p className="text-sm text-slate-500 mb-6">Select the subscription tier for {selectedData?.name}.</p>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {/* Essentials */}
                        <button
                          type="button"
                          onClick={() => setActiveSubscription("essentials")}
                          className={`relative flex flex-col p-6 rounded-xl border-2 text-left transition-all ${
                            activeSubscription === "essentials"
                              ? "border-[#33295e] bg-[#33295e]/5"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          {activeSubscription === "essentials" && (
                            <span className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full bg-[#33295e] text-white">Active</span>
                          )}
                          <span className="text-base font-semibold text-slate-900 mb-1">Essentials</span>
                          <span className="text-xs text-slate-500 leading-relaxed">Core data management and reporting tools for smaller organisations.</span>
                          <ul className="mt-4 space-y-1.5">
                            {["Core dashboards", "Attendance & behaviour", "Key stage performance", "Standard reporting", "Baseline benchmarking"].map(f => (
                              <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#33295e] shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </button>

                        {/* Insight */}
                        <button
                          type="button"
                          onClick={() => setActiveSubscription("insight")}
                          className={`relative flex flex-col p-6 rounded-xl border-2 text-left transition-all ${
                            activeSubscription === "insight"
                              ? "border-[#33295e] bg-[#33295e]/5"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          {activeSubscription === "insight" && (
                            <span className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full bg-[#33295e] text-white">Active</span>
                          )}
                          <span className="text-base font-semibold text-slate-900 mb-1">Insight</span>
                          <span className="text-xs text-slate-500 leading-relaxed">Advanced analytics and Power BI integration for growing trusts.</span>
                          <ul className="mt-4 space-y-1.5">
                            {["Everything in Essentials", "Full reporting suite", "Cross-school benchmarking", "MAT-level visibility"].map(f => (
                              <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#33295e] shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </button>

                        {/* Enterprise */}
                        <button
                          type="button"
                          onClick={() => setActiveSubscription("enterprise")}
                          className={`relative flex flex-col p-6 rounded-xl border-2 text-left transition-all ${
                            activeSubscription === "enterprise"
                              ? "border-[#33295e] bg-[#33295e]/5"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          {activeSubscription === "enterprise" && (
                            <span className="absolute top-3 right-3 text-xs font-medium px-2 py-0.5 rounded-full bg-[#33295e] text-white">Active</span>
                          )}
                          <span className="text-base font-semibold text-slate-900 mb-1">Enterprise</span>
                          <span className="text-xs text-slate-500 leading-relaxed">Full platform access with dedicated support for large MATs.</span>
                          <ul className="mt-4 space-y-1.5">
                            {["Everything in Insight", "MAT-wide dashboards", "Advanced analytics", "Enhanced integrations"].map(f => (
                              <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#33295e] shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </button>
                      </div>

                      {/* Add-ons Section */}
                      <div className="border-t border-slate-200 pt-6 mt-6">
                        <h3 className="text-base font-semibold text-slate-900 mb-1">Add-ons</h3>
                        <p className="text-sm text-slate-500 mb-4">Enhance your subscription with additional features.</p>

                        <div className="space-y-3">
                          <div
                            className={`rounded-lg border-2 transition-all ${
                              addons.reportBuilder
                                ? "border-[#33295e] bg-[#33295e]/5"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <div
                              onClick={() => setAddons(prev => ({ ...prev, reportBuilder: !prev.reportBuilder }))}
                              className="flex items-center justify-between p-4 cursor-pointer"
                            >
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-slate-900">Report Builder</span>
                                  {addons.reportBuilder && (
                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#33295e] text-white">Enabled</span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">Enables the Power BI tab for custom report building and advanced visualisations.</p>
                              </div>
                              <div className={`w-10 h-6 rounded-full p-0.5 transition-colors ${addons.reportBuilder ? "bg-[#33295e]" : "bg-slate-300"}`}>
                                <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${addons.reportBuilder ? "translate-x-4" : "translate-x-0"}`} />
                              </div>
                            </div>

                            {addons.reportBuilder && (
                              <div className="px-4 pb-4 pt-0 border-t border-slate-200/50">
                                <div className="flex items-center justify-between mt-3">
                                  <div>
                                    <span className="text-xs font-medium text-slate-700">Users</span>
                                    <p className="text-xs text-slate-500">2 users included. Purchase additional users as needed.</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={(e) => { e.stopPropagation(); setReportBuilderUsers(Math.max(2, reportBuilderUsers - 1)) }}
                                      className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                      disabled={reportBuilderUsers <= 2}
                                    >
                                      -
                                    </button>
                                    <span className="w-8 text-center text-sm font-medium text-slate-900">{reportBuilderUsers}</span>
                                    <button
                                      type="button"
                                      onClick={(e) => { e.stopPropagation(); setReportBuilderUsers(reportBuilderUsers + 1) }}
                                      className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-slate-50"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                                {reportBuilderUsers > 2 && (
                                  <p className="text-xs text-slate-500 mt-2 text-right">{reportBuilderUsers - 2} additional user{reportBuilderUsers > 3 ? "s" : ""} selected</p>
                                )}
                              </div>
                            )}
                          </div>

                          <div
                            className={`rounded-lg border-2 transition-all ${
                              addons.ai
                                ? "border-[#33295e] bg-[#33295e]/5"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <button
                              type="button"
                              role="switch"
                              aria-checked={addons.ai}
                              onClick={() => setAddons(prev => ({ ...prev, ai: !prev.ai }))}
                              className="flex w-full items-center justify-between p-4 text-left cursor-pointer"
                            >
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-slate-900">AI</span>
                                  {addons.ai && (
                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#33295e] text-white">Enabled</span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">Enables AI Chat and AI-assisted features across the platform.</p>
                              </div>
                              <div className={`w-10 h-6 rounded-full p-0.5 transition-colors ${addons.ai ? "bg-[#33295e]" : "bg-slate-300"}`}>
                                <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${addons.ai ? "translate-x-4" : "translate-x-0"}`} />
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>

                      {(activeSubscription || addons.reportBuilder) && (
                        <div className="flex items-center justify-end gap-3 pt-2">
                          {subscriptionSaved && (
                            <span className="text-sm text-green-600 font-medium">Subscription saved successfully</span>
                          )}
                          <Button
                            className="text-white"
                            style={{ backgroundColor: "#33295e" }}
                            onClick={() => {
                              if (activeSubscription) {
                                localStorage.setItem("organisationSubscription", activeSubscription)
                              }
                              localStorage.setItem("reportBuilderEnabled", String(addons.reportBuilder))
                              setSubscriptionSaved(true)
                              setTimeout(() => setSubscriptionSaved(false), 3000)
                            }}
                          >
                            Save Subscription
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Basic Information Tab */}
                  {settingsTab === "basic" && (
                    <div className="space-y-6">
                      {isEditing && editingItem ? (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="col-span-2">
                            <label className="text-xs text-slate-500 block mb-1">Name</label>
                            <Input
                              value={editingItem.name}
                              onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                              className="h-9"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Organisation Abbreviation</label>
                            <Input
                              value={editingItem.abbreviation}
                              onChange={(e) => setEditingItem({ ...editingItem, abbreviation: e.target.value })}
                              maxLength={10}
                              placeholder="e.g. SCMAT"
                              className="h-9"
                            />
                          </div>
                          {"urn" in editingItem ? (
                            <>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">URN</label>
                                <Input
                                  value={editingItem.urn}
                                  onChange={(e) => setEditingItem({ ...editingItem, urn: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Head Teacher</label>
                                <Input
                                  value={(editingItem as SchoolData).headTeacher}
                                  onChange={(e) => setEditingItem({ ...editingItem, headTeacher: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Phase</label>
                                <Select
                                  value={(editingItem as SchoolData).phase ?? ""}
                                  onValueChange={(val) => setEditingItem({ ...editingItem, phase: val })}
                                >
                                  <SelectTrigger className="h-9">
                                    <SelectValue placeholder="Select phase..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Nursery">Nursery</SelectItem>
                                    <SelectItem value="Primary">Primary</SelectItem>
                                    <SelectItem value="Secondary">Secondary</SelectItem>
                                    <SelectItem value="All Through">All Through</SelectItem>
                                    <SelectItem value="Special">Special</SelectItem>
                                    <SelectItem value="PRU">PRU</SelectItem>
                                    <SelectItem value="16-19">16-19</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Local Authority</label>
                                <Input
                                  value={(editingItem as SchoolData).localAuthority ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, localAuthority: e.target.value })}
                                  className="h-9"
                                />
                              </div>

                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Age Range</label>
                                <Input
                                  value={(editingItem as SchoolData).ageRange ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, ageRange: e.target.value })}
                                  placeholder="e.g. 11-18"
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Phase of Education</label>
                                <Input
                                  value={(editingItem as SchoolData).phaseOfEducation ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, phaseOfEducation: e.target.value })}
                                  placeholder="e.g. Secondary"
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Academy Trust</label>
                                <Input
                                  value={(editingItem as SchoolData).academyTrust ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, academyTrust: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Date Joined Trust</label>
                                <Input
                                  type="date"
                                  value={(editingItem as SchoolData).dateJoinedTrust ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, dateJoinedTrust: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Gender</label>
                                <Select
                                  value={(editingItem as SchoolData).gender ?? ""}
                                  onValueChange={(val) => setEditingItem({ ...editingItem, gender: val })}
                                >
                                  <SelectTrigger className="h-9">
                                    <SelectValue placeholder="Select gender..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Boys">Boys</SelectItem>
                                    <SelectItem value="Girls">Girls</SelectItem>
                                    <SelectItem value="Mixed">Mixed</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">DfE Number</label>
                                <Input
                                  value={(editingItem as SchoolData).dfeNumber ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, dfeNumber: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">UKPRN</label>
                                <Input
                                  value={(editingItem as SchoolData).ukprn ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, ukprn: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div className="col-span-2">
                                <label className="text-xs text-slate-500 block mb-1">Website</label>
                                <Input
                                  type="url"
                                  value={(editingItem as SchoolData).website ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, website: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Religious Character</label>
                                <Input
                                  value={(editingItem as SchoolData).religiousCharacter ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, religiousCharacter: e.target.value })}
                                  placeholder="e.g. Roman Catholic"
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Diocese</label>
                                <Input
                                  value={(editingItem as SchoolData).diocese ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, diocese: e.target.value })}
                                  className="h-9"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Nursery Provision</label>
                                <Select
                                  value={(editingItem as SchoolData).nurseryProvision ?? ""}
                                  onValueChange={(val) => setEditingItem({ ...editingItem, nurseryProvision: val })}
                                >
                                  <SelectTrigger className="h-9">
                                    <SelectValue placeholder="Select..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Yes">Yes</SelectItem>
                                    <SelectItem value="No">No</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Sixth Form Provision</label>
                                <Select
                                  value={(editingItem as SchoolData).sixthFormProvision ?? ""}
                                  onValueChange={(val) => setEditingItem({ ...editingItem, sixthFormProvision: val })}
                                >
                                  <SelectTrigger className="h-9">
                                    <SelectValue placeholder="Select..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Yes">Yes</SelectItem>
                                    <SelectItem value="No">No</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">School PAN</label>
                                <Input
                                  value={(editingItem as SchoolData).schoolPan ?? ""}
                                  onChange={(e) => setEditingItem({ ...editingItem, schoolPan: e.target.value })}
                                  placeholder="e.g. 1080"
                                  className="h-9"
                                />
                              </div>
                            </>
                          ) : (
                            <div className="col-span-2">
                              <label className="text-xs text-slate-500 block mb-1">CEO</label>
                              <Input
                                value={(editingItem as MATData).ceo}
                                onChange={(e) => setEditingItem({ ...editingItem, ceo: e.target.value })}
                                className="h-9"
                              />
                            </div>
                          )}
                          <div className="col-span-2">
                            <label className="text-xs text-slate-500 block mb-1">Address</label>
                            <Input
                              value={editingItem.address}
                              onChange={(e) => setEditingItem({ ...editingItem, address: e.target.value })}
                              className="h-9"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Phone</label>
                            <Input
                              value={editingItem.phone}
                              onChange={(e) => setEditingItem({ ...editingItem, phone: e.target.value })}
                              className="h-9"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Email</label>
                            <Input
                              value={editingItem.email}
                              onChange={(e) => setEditingItem({ ...editingItem, email: e.target.value })}
                              className="h-9"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Organisation Created Date</label>
                            <Input
                              value={new Date(editingItem.createdDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                              disabled
                              className="h-9 bg-slate-50 text-slate-500"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Expiry Date</label>
                            <Input
                              type="date"
                              value={editingItem.expiryDate}
                              onChange={(e) => setEditingItem({ ...editingItem, expiryDate: e.target.value })}
                              className="h-9"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-4">
                          {"urn" in selectedData ? (
                            <>
                              <div>
                                <span className="text-xs text-slate-500">URN</span>
                                <p className="text-sm text-slate-900">{selectedData.urn}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Head Teacher</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).headTeacher}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Phase</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).phase ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Local Authority</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).localAuthority ?? "—"}</p>
                              </div>

                              <div>
                                <span className="text-xs text-slate-500">Age Range</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).ageRange ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Phase of Education</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).phaseOfEducation ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Academy Trust</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).academyTrust ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Date Joined Trust</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).dateJoinedTrust ? new Date((selectedData as SchoolData).dateJoinedTrust!).toLocaleDateString('en-GB') : "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Gender</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).gender ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">DfE Number</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).dfeNumber ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">UKPRN</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).ukprn ?? "—"}</p>
                              </div>
                              <div className="col-span-2">
                                <span className="text-xs text-slate-500">Website</span>
                                <p className="text-sm text-slate-900">
                                  {(selectedData as SchoolData).website ? (
                                    <a href={(selectedData as SchoolData).website} target="_blank" rel="noopener noreferrer" className="text-[#33295e] hover:underline">
                                      {(selectedData as SchoolData).website}
                                    </a>
                                  ) : (
                                    "—"
                                  )}
                                </p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Religious Character</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).religiousCharacter ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Diocese</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).diocese ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Nursery Provision</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).nurseryProvision ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">Sixth Form Provision</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).sixthFormProvision ?? "—"}</p>
                              </div>
                              <div>
                                <span className="text-xs text-slate-500">School PAN</span>
                                <p className="text-sm text-slate-900">{(selectedData as SchoolData).schoolPan ?? "—"}</p>
                              </div>
                            </>
                          ) : (
                            <div className="col-span-2">
                              <span className="text-xs text-slate-500">CEO</span>
                              <p className="text-sm text-slate-900">{(selectedData as MATData).ceo}</p>
                            </div>
                          )}
                          <div>
                            <span className="text-xs text-slate-500">Organisation Abbreviation</span>
                            <p className="text-sm text-slate-900">{selectedData.abbreviation}</p>
                          </div>
                          <div className="col-span-2">
                            <span className="text-xs text-slate-500">Address</span>
                            <p className="text-sm text-slate-900">{selectedData.address}</p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500">Phone</span>
                            <p className="text-sm text-slate-900">{selectedData.phone}</p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500">Email</span>
                            <p className="text-sm text-slate-900">{selectedData.email}</p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500">Organisation Created Date</span>
                            <p className="text-sm text-slate-900">
                              {new Date(selectedData.createdDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500">Expiry Date</span>
                            <p className={`text-sm flex items-center gap-2 ${isExpired ? "text-red-700 font-semibold" : "text-slate-900"}`}>
                              {new Date(selectedData.expiryDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                              {isExpired && (
                                <span className="text-xs font-semibold text-red-700 bg-red-100 px-2 py-0.5 rounded uppercase tracking-wide">
                                  Expired
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      )}

                      {"urn" in selectedData && (
                        <PanTable
                          phase={(isEditing && editingItem ? (editingItem as SchoolData) : (selectedData as SchoolData)).phase}
                          sixthFormProvision={
                            (isEditing && editingItem ? (editingItem as SchoolData) : (selectedData as SchoolData))
                              .sixthFormProvision
                          }
                          values={
                            (isEditing && editingItem ? (editingItem as SchoolData) : (selectedData as SchoolData))
                              .panByIntake
                          }
                          isEditing={isEditing && !!editingItem}
                          onChange={(panByIntake) => editingItem && setEditingItem({ ...editingItem, panByIntake })}
                        />
                      )}

                      {/* Parent MAT for standalone school selected from dropdown */}
                      {selectedType === "school" && (selectedData as SchoolData).matId && (
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900 mb-3">Parent Trust</h3>
                          <p className="text-sm text-slate-600">
                            {getParentMAT(selectedData as SchoolData)?.name}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Branding Tab */}
                  {settingsTab === "branding" && (
                    <div className="space-y-6">
                      {isEditing && editingItem ? (
                        <>
                          <div className="grid grid-cols-1 gap-8">
                            <div>
                              <label className="text-xs text-slate-500 block mb-4 font-semibold uppercase tracking-wider">Logo</label>
                              <div className="flex flex-col items-start gap-4">
                                <div className="w-40 h-40 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-center justify-center border-2 border-slate-200 overflow-hidden shadow-sm">
                                  {editingItem.logo && editingItem.logo !== "/placeholder.svg" ? (
                                    <Image
                                      src={editingItem.logo}
                                      alt="Logo"
                                      width={160}
                                      height={160}
                                      className="object-contain w-full h-full p-4"
                                    />
                                  ) : (
                                    <span className="text-sm text-slate-400 text-center px-2">No logo uploaded</span>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  <label
                                    htmlFor="logo-upload"
                                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
                                  >
                                    {editingItem.logo && editingItem.logo !== "/placeholder.svg" ? "Change Logo" : "Upload Logo"}
                                  </label>
                                  <input
                                    id="logo-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0]
                                      if (file) {
                                        const url = URL.createObjectURL(file)
                                        setEditingItem({ ...editingItem, logo: url })
                                      }
                                      e.target.value = ""
                                    }}
                                  />
                                  {editingItem.logo && editingItem.logo !== "/placeholder.svg" && (
                                    <button
                                      type="button"
                                      onClick={() => setEditingItem({ ...editingItem, logo: "/placeholder.svg" })}
                                      className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                                    >
                                      Remove
                                    </button>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500">PNG, JPG, SVG up to 5MB</p>
                              </div>
                            </div>
                            <div>
                              <label className="text-xs text-slate-500 block mb-4 font-semibold uppercase tracking-wider">AI Report Template</label>
                              <div className="flex flex-col items-start gap-4">
                                <div className="flex w-full max-w-md items-center gap-3 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-4 shadow-sm">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200">
                                    <FileText className="h-5 w-5 text-[#2B579A]" aria-hidden="true" />
                                  </div>
                                  {editingItem.reportTemplateName ? (
                                    <div className="min-w-0">
                                      <p className="truncate text-sm font-medium text-slate-700">{editingItem.reportTemplateName}</p>
                                      <p className="text-xs text-slate-500">{formatFileSize(editingItem.reportTemplateSize)}</p>
                                    </div>
                                  ) : (
                                    <span className="text-sm text-slate-400">No template uploaded</span>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  <label
                                    htmlFor="report-template-upload"
                                    className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
                                  >
                                    {editingItem.reportTemplateName ? "Change Template" : "Upload Template"}
                                  </label>
                                  <input
                                    id="report-template-upload"
                                    type="file"
                                    accept=".docx,.dotx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.wordprocessingml.template"
                                    className="hidden"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0]
                                      if (file) {
                                        setEditingItem({ ...editingItem, reportTemplateName: file.name, reportTemplateSize: file.size })
                                      }
                                      e.target.value = ""
                                    }}
                                  />
                                  {editingItem.reportTemplateName && (
                                    <button
                                      type="button"
                                      onClick={() => setEditingItem({ ...editingItem, reportTemplateName: undefined, reportTemplateSize: undefined })}
                                      className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                                    >
                                      Remove
                                    </button>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500">Word document (.docx or .dotx) up to 10MB. Used as the layout for AI-generated reports.</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                              <label className="text-xs text-slate-500 block mb-1">Primary Color</label>
                              <div className="flex gap-2">
                                <Input
                                  type="color"
                                  value={editingItem.primaryColor}
                                  onChange={(e) => setEditingItem({ ...editingItem, primaryColor: e.target.value })}
                                  className="h-9 w-12 p-1 cursor-pointer"
                                />
                                <Input
                                  value={editingItem.primaryColor}
                                  onChange={(e) => setEditingItem({ ...editingItem, primaryColor: e.target.value })}
                                  className="h-9 flex-1"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="text-xs text-slate-500 block mb-1">Secondary Color</label>
                              <div className="flex gap-2">
                                <Input
                                  type="color"
                                  value={editingItem.secondaryColor}
                                  onChange={(e) => setEditingItem({ ...editingItem, secondaryColor: e.target.value })}
                                  className="h-9 w-12 p-1 cursor-pointer"
                                />
                                <Input
                                  value={editingItem.secondaryColor}
                                  onChange={(e) => setEditingItem({ ...editingItem, secondaryColor: e.target.value })}
                                  className="h-9 flex-1"
                                />
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="grid grid-cols-1 gap-8">
                          <div>
                            <span className="text-xs text-slate-500 block mb-4 font-semibold uppercase tracking-wider">Logo</span>
                            <div className="w-40 h-40 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-center justify-center border-2 border-slate-200 overflow-hidden shadow-sm">
                              {selectedData.logo && selectedData.logo !== "/placeholder.svg" ? (
                                <Image
                                  src={selectedData.logo}
                                  alt="Logo"
                                  width={160}
                                  height={160}
                                  className="object-contain w-full h-full p-4"
                                />
                              ) : (
                                <span className="text-sm text-slate-400 text-center px-2">No logo uploaded</span>
                              )}
                            </div>
                          </div>
                          <div>
                            <span className="text-xs text-slate-500 block mb-4 font-semibold uppercase tracking-wider">AI Report Template</span>
                            <div className="flex w-full max-w-md items-center gap-3 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-4 shadow-sm">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200">
                                <FileText className="h-5 w-5 text-[#2B579A]" aria-hidden="true" />
                              </div>
                              {selectedData.reportTemplateName ? (
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-slate-700">{selectedData.reportTemplateName}</p>
                                  <p className="text-xs text-slate-500">{formatFileSize(selectedData.reportTemplateSize)}</p>
                                </div>
                              ) : (
                                <span className="text-sm text-slate-400">No template uploaded</span>
                              )}
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <span className="text-xs text-slate-500 block mb-2 font-semibold uppercase tracking-wider">Primary Color</span>
                              <div className="flex items-center gap-3">
                                <div 
                                  className="w-12 h-12 rounded-lg border-2 border-slate-200 shadow-sm"
                                  style={{ backgroundColor: selectedData.primaryColor }}
                                />
                                <span className="text-sm font-mono text-slate-700">{selectedData.primaryColor}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-xs text-slate-500 block mb-2 font-semibold uppercase tracking-wider">Secondary Color</span>
                              <div className="flex items-center gap-3">
                                <div 
                                  className="w-12 h-12 rounded-lg border-2 border-slate-200 shadow-sm"
                                  style={{ backgroundColor: selectedData.secondaryColor }}
                                />
                                <span className="text-sm font-mono text-slate-700">{selectedData.secondaryColor}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Power BI Tab */}
                  {settingsTab === "powerbi" && (
                    <div className="space-y-6">
                      {!addons.reportBuilder ? (
                        /* Report Builder Add-on Required */
                        <div className="flex flex-col items-center justify-center py-16">
                          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </div>
                          <h3 className="text-lg font-medium text-slate-900 mb-2">Report Builder Required</h3>
                          <p className="text-sm text-slate-500 text-center max-w-md mb-6">
                            Power BI integration requires the Report Builder add-on. Enable it in your subscription to unlock custom report building and advanced visualisations.
                          </p>
                          <Button 
                            onClick={() => setSettingsTab("subscription")}
                            className="text-white"
                            style={{ backgroundColor: "#33295e" }}
                          >
                            View Subscription Options
                          </Button>
                        </div>
                      ) : !powerBiActivated ? (
                        /* Not Activated State */
                        <div className="flex flex-col items-center justify-center py-16">
                          <h3 className="text-lg font-medium text-slate-900 mb-3">Power BI Integration</h3>
                          <p className="text-sm text-slate-500 text-center max-w-md mb-8">
                            Activate Power BI integration to connect {selectedData?.name} workspace and manage user access to reports.
                          </p>
                          <Button 
                            onClick={() => {
                              setPowerBiActivated(true)
                              setPowerBiWorkspaceName("St Clare MAT - Power BI Workspace")
                              setPowerBiEmail("powerbi.admin@stclaremat.org")
                              setPowerBiPassword("Sc@M4T2024!pbi")
                            }}
                            className="text-white"
                            style={{ backgroundColor: "#33295e" }}
                          >
                            Activate
                          </Button>
                        </div>
                      ) : (
                        /* Activated State */
                        <div>
                          {/* Header with Deactivate Button */}
                          <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-medium text-slate-900">Power BI Workspace</h3>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDeactivateDialogOpen(true)}
                              className="border-slate-200 text-slate-600 hover:bg-[#33295e] hover:text-white hover:border-[#33295e] transition-colors"
                            >
                              Deactivate
                            </Button>
                          </div>

                          <div className="space-y-8">
                            {/* Workspace Settings Section */}
                            <div>
                              <h4 className="text-sm font-medium text-slate-900 mb-4">Workspace Settings</h4>
                              <div className="space-y-4">
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">Workspace Name</label>
                                  <Input
                                    value={powerBiWorkspaceName}
                                    readOnly
                                    className="h-9 max-w-md bg-slate-50 text-slate-600 cursor-default"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">User Email</label>
                                  <Input
                                    type="email"
                                    value={powerBiEmail}
                                    readOnly
                                    className="h-9 max-w-md bg-slate-50 text-slate-600 cursor-default"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">Password</label>
                                  <div className="flex items-center gap-2 max-w-md">
                                    <Input
                                      type={showPowerBiPassword ? "text" : "password"}
                                      value={powerBiPassword}
                                      readOnly
                                      className="h-9 bg-slate-50 text-slate-600 cursor-default"
                                    />
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => setShowPowerBiPassword(!showPowerBiPassword)}
                                      className="h-9 px-3 border-slate-200 text-slate-600 hover:bg-slate-50 shrink-0"
                                    >
                                      {showPowerBiPassword ? "Hide" : "Show"}
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Workspace Users Section */}
                            <div>
                              <h4 className="text-sm font-medium text-slate-900 mb-4">Workspace Users</h4>
                              
                              {/* Add User */}
                              <div className="mb-4">
                                <div className="flex gap-2">
                                  <Input
                                    type="email"
                                    value={newPowerBiUserEmail}
                                    onChange={(e) => { setNewPowerBiUserEmail(e.target.value); setPowerBiUserError("") }}
                                    placeholder="Enter email address to add user"
                                    className="h-9 max-w-md"
                                    onKeyDown={(e) => e.key === "Enter" && !addingPowerBiUser && handleAddPowerBiUser()}
                                  />
                                  <Button 
                                    onClick={handleAddPowerBiUser}
                                    disabled={addingPowerBiUser || !newPowerBiUserEmail}
                                    size="sm"
                                    className="text-white h-9 min-w-[100px]"
                                    style={{ backgroundColor: "#33295e" }}
                                  >
                                    {addingPowerBiUser ? (
                                      <Spinner size="sm" className="border-white/40 border-t-white" />
                                    ) : (
                                      <>
                                        <Plus className="w-4 h-4 mr-1" />
                                        Add User
                                      </>
                                    )}
                                  </Button>
                                </div>
                                {powerBiUserError && (
                                  <p className="text-xs text-red-500 mt-1">{powerBiUserError}</p>
                                )}
                              </div>

                              {/* Users List */}
                              <div className="border border-slate-200 rounded-lg overflow-hidden">
                                <table className="w-full">
                                  <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                      <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Name</th>
                                      <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Email</th>
                                      <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Workspace Email</th>
                                      <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Password</th>
                                      <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Status</th>
                                      <th className="text-right text-xs font-medium text-slate-500 px-4 py-3">Actions</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {powerBiUsers.map((user) => (
                                      <tr key={user.id} className="border-b border-slate-100 last:border-0">
                                        <td className="px-4 py-3 text-sm text-slate-900">{user.name}</td>
                                        <td className="px-4 py-3 text-sm text-slate-600">{user.email}</td>
                                        <td className="px-4 py-3 text-sm text-slate-600">{user.workspaceEmail}</td>
                                        <td className="px-4 py-3 text-sm text-slate-600 font-mono">{user.password}</td>
                                        <td className="px-4 py-3">
                                          {user.invited ? (
                                            <span className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                              Invite sent
                                            </span>
                                          ) : (
                                            <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                                              Active
                                            </span>
                                          )}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                          <button
                                            onClick={() => setPowerBiUsers(powerBiUsers.filter(u => u.id !== user.id))}
                                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded transition-colors"
                                          >
                                            <Trash2 className="w-4 h-4" />
                                          </button>
                                        </td>
                                      </tr>
                                    ))}
                                    {powerBiUsers.length === 0 && (
                                      <tr>
                                        <td colSpan={6} className="px-4 py-8 text-center text-sm text-slate-500">
                                          No users added yet
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
            </CardContent>
          </Card>
          )}
        </div>
      </div>

      {/* Manage Schools Modal */}
      <Dialog open={manageSchoolsOpen} onOpenChange={setManageSchoolsOpen}>
        <DialogContent className="max-w-2xl p-0 flex flex-col max-h-[80vh]">
          <div className="p-6 pb-4 border-b">
            <h2 className="text-lg font-semibold text-slate-900">Manage Schools</h2>
            <p className="text-sm text-slate-500 mt-1">{selectedMAT?.name}</p>
          </div>
          
          <div className="p-6 flex-1 overflow-auto">
            {/* Search to add new school */}
            <div className="mb-6">
              <label className="text-xs text-slate-500 block mb-2">Add School by URN or Name</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search by URN or school name..."
                  value={manageSchoolsSearch}
                  onChange={(e) => setManageSchoolsSearch(e.target.value)}
                  className="pl-10 h-10"
                />
              </div>
              {manageSchoolsSearch && (
                <div className="mt-2 border border-slate-200 rounded-lg max-h-[150px] overflow-auto">
                  {standaloneSchools
                    .filter(school => 
                      school.urn.toLowerCase().includes(manageSchoolsSearch.toLowerCase()) ||
                      school.name.toLowerCase().includes(manageSchoolsSearch.toLowerCase())
                    )
                    .map(school => (
                      <button
                        key={school.id}
                        onClick={() => {
                          if (selectedMAT) {
                            // Add school to MAT
                            const updatedSchool = { ...school, matId: selectedMAT.id }
                            setMats(mats.map(mat => 
                              mat.id === selectedMAT.id 
                                ? { ...mat, schools: [...mat.schools, updatedSchool] }
                                : mat
                            ))
                            setStandaloneSchools(standaloneSchools.filter(s => s.id !== school.id))
                            setManageSchoolsSearch("")
                          }
                        }}
                        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 text-left border-b border-slate-100 last:border-0"
                      >
                        <div>
                          <span className="text-sm font-medium text-slate-900">{school.name}</span>
                          <span className="text-xs text-slate-500 ml-2">URN: {school.urn}</span>
                        </div>
                        <span className="text-xs text-[#33295e] font-medium">Add</span>
                      </button>
                    ))}
                  {standaloneSchools.filter(school => 
                    school.urn.toLowerCase().includes(manageSchoolsSearch.toLowerCase()) ||
                    school.name.toLowerCase().includes(manageSchoolsSearch.toLowerCase())
                  ).length === 0 && (
                    <div className="px-4 py-3 text-sm text-slate-500 text-center">
                      No schools found
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Current schools in MAT */}
            <div>
              <label className="text-xs text-slate-500 block mb-2">Schools in this MAT</label>
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left py-2.5 px-4 text-xs font-medium text-slate-600 w-[120px]">URN</th>
                      <th className="text-left py-2.5 px-4 text-xs font-medium text-slate-600">School Name</th>
                      <th className="py-2.5 px-4 w-[60px]"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMAT?.schools.map(school => (
                      <tr key={school.id} className="border-b border-slate-100 last:border-0">
                        <td className="py-3 px-4 text-sm text-slate-600">{school.urn}</td>
                        <td className="py-3 px-4 text-sm text-slate-900">{school.name}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 justify-end">
                            <button
                              onClick={() => {
                                setSchoolToUnlink(school)
                                setUnlinkSchoolDialogOpen(true)
                              }}
                              className="flex items-center gap-1 px-2 py-1 text-xs text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 hover:border-red-200 rounded transition-colors"
                              title="Unlink school from MAT"
                            >
                              <Unlink className="w-3.5 h-3.5" />
                              Unlink
                            </button>
                            <button
                              onClick={() => {
                                setSchoolToDelete(school)
                                setDeleteSchoolDialogOpen(true)
                              }}
                              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded transition-colors"
                              title="Delete school"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {selectedMAT?.schools.length === 0 && (
                      <tr>
                        <td colSpan={3} className="py-6 text-center text-sm text-slate-500">
                          No schools in this MAT
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="p-6 pt-4 border-t flex justify-end">
            <Button
              onClick={() => setManageSchoolsOpen(false)}
              className="px-4 text-white"
              style={{ backgroundColor: "#33295e" }}
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Deactivate Power BI Confirmation Dialog */}
      <Dialog open={deactivateDialogOpen} onOpenChange={(open) => !open && setDeactivateDialogOpen(false)}>
        <DialogContent className="max-w-md">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Confirm Deactivate</h2>
          <div className="py-4">
            <p className="text-sm text-slate-600">
              Are you sure you want to deactivate the Power BI integration for <span className="font-semibold text-slate-900">{selectedData?.name}</span>? This will remove all workspace access.
            </p>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setDeactivateDialogOpen(false)}
              className="px-4"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                setPowerBiActivated(false)
                setPowerBiWorkspaceName("")
                setPowerBiEmail("")
                setPowerBiPassword("")
                setDeactivateDialogOpen(false)
              }}
              className="px-4 text-white"
              style={{ backgroundColor: "#33295e" }}
            >
              Deactivate
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete School Confirmation Dialog */}
      <Dialog open={deleteSchoolDialogOpen} onOpenChange={(open) => !open && setDeleteSchoolDialogOpen(false)}>
        <DialogContent className="max-w-md">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Confirm Remove School</h2>
          <div className="py-4">
            <p className="text-sm text-slate-600">
              Are you sure you want to remove <span className="font-semibold text-slate-900">{schoolToDelete?.name}</span> from this MAT?
            </p>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setDeleteSchoolDialogOpen(false)}
              className="px-4"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (selectedMAT && schoolToDelete) {
                  const updatedSchool = { ...schoolToDelete, matId: undefined }
                  setStandaloneSchools([...standaloneSchools, updatedSchool])
                  setMats(mats.map(mat => 
                    mat.id === selectedMAT.id 
                      ? { ...mat, schools: mat.schools.filter(s => s.id !== schoolToDelete.id) }
                      : mat
                  ))
                }
                setDeleteSchoolDialogOpen(false)
                setSchoolToDelete(null)
              }}
              className="px-4 text-white"
              style={{ backgroundColor: "#33295e" }}
            >
              Remove
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Unlink School Confirmation Dialog */}
      <Dialog open={unlinkSchoolDialogOpen} onOpenChange={(open) => !open && setUnlinkSchoolDialogOpen(false)}>
        <DialogContent className="max-w-md">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Confirm Unlink School</h2>
          <div className="py-4">
            <p className="text-sm text-slate-600">
              Are you sure you want to unlink <span className="font-semibold text-slate-900">{schoolToUnlink?.name}</span> from this MAT? It will become a standalone organisation.
            </p>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setUnlinkSchoolDialogOpen(false)}
              className="px-4"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (selectedId && schoolToUnlink) {
                  setMats(prev => prev.map(m =>
                    m.id === selectedId
                      ? { ...m, schools: m.schools.filter(s => s.id !== schoolToUnlink.id) }
                      : m
                  ))
                  setStandaloneSchools(prev => [...prev, { ...schoolToUnlink, matId: undefined }])
                  if (drillDownSchoolId === schoolToUnlink.id) setDrillDownSchoolId(null)
                }
                setUnlinkSchoolDialogOpen(false)
                setSchoolToUnlink(null)
              }}
              className="px-4 text-white"
              style={{ backgroundColor: "#33295e" }}
            >
              Unlink
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Organisation Modal */}
      <Dialog open={addModalOpen} onOpenChange={setAddModalOpen}>
        <DialogContent className="max-w-md p-0 flex flex-col">
          <div className="p-6 pb-4 border-b">
            <h2 className="text-lg font-semibold text-slate-900">Add Organisation</h2>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="text-xs text-slate-500 block mb-1">Type</label>
              <Select value={newOrgType} onValueChange={(value: "mat" | "school") => { setNewOrgType(value); setNewOrgName(""); }}>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mat">Multi-Academy Trust (MAT)</SelectItem>
                  <SelectItem value="school">School</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs text-slate-500 block mb-1">Name</label>
              <Select value={newOrgName} onValueChange={setNewOrgName}>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder={newOrgType === "mat" ? "Select a MAT" : "Select a school"} />
                </SelectTrigger>
                <SelectContent>
                  {newOrgType === "mat" ? (
                    mats.map((mat) => (
                      <SelectItem key={mat.id} value={mat.id}>
                        {mat.name}
                      </SelectItem>
                    ))
                  ) : (
                    getAllSchools().map((school) => (
                      <SelectItem key={school.id} value={school.id}>
                        {school.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs text-slate-500 block mb-1">Expiry Date</label>
              <ScrollingDatePicker
                value={newOrgExpiry ? new Date(`${newOrgExpiry}T00:00:00`) : null}
                onChange={(date) => {
                  const y = date.getFullYear()
                  const m = String(date.getMonth() + 1).padStart(2, "0")
                  const d = String(date.getDate()).padStart(2, "0")
                  setNewOrgExpiry(`${y}-${m}-${d}`)
                }}
                placeholder="Select a date"
                className="w-full"
              />
            </div>
          </div>

          <div className="p-6 pt-4 border-t flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setAddModalOpen(false)}
              className="px-4"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddOrganisation}
              disabled={!newOrgName || !newOrgExpiry}
              className="px-4 text-white disabled:opacity-50"
              style={{ backgroundColor: "#33295e" }}
            >
              Add
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
