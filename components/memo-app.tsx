"use client"

import { useState } from "react"
import { Plus, Search, Trash2, Edit3, Check, X, StickyNote, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"

interface Memo {
  id: string
  title: string
  content: string
  color: string
  createdAt: Date
}

const colorOptions = [
  "bg-amber-100",
  "bg-sky-100",
  "bg-rose-100",
  "bg-emerald-100",
  "bg-violet-100",
]

export function MemoApp() {
  const [memos, setMemos] = useState<Memo[]>([
    {
      id: "1",
      title: "오늘의 할 일",
      content: "프로젝트 미팅 준비하기\n점심 약속 확인\n운동 30분",
      color: "bg-amber-100",
      createdAt: new Date(),
    },
    {
      id: "2",
      title: "아이디어 노트",
      content: "새로운 앱 기능에 대한 아이디어를 정리해두기",
      color: "bg-sky-100",
      createdAt: new Date(),
    },
    {
      id: "3",
      title: "쇼핑 리스트",
      content: "우유, 빵, 계란, 과일",
      color: "bg-rose-100",
      createdAt: new Date(),
    },
  ])
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newMemo, setNewMemo] = useState({ title: "", content: "", color: "bg-amber-100" })

  const filteredMemos = memos.filter(
    (memo) =>
      memo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      memo.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCreateMemo = () => {
    if (!newMemo.title.trim() && !newMemo.content.trim()) return

    const memo: Memo = {
      id: Date.now().toString(),
      title: newMemo.title || "제목 없음",
      content: newMemo.content,
      color: newMemo.color,
      createdAt: new Date(),
    }

    setMemos([memo, ...memos])
    setNewMemo({ title: "", content: "", color: "bg-amber-100" })
    setIsCreating(false)
  }

  const handleDeleteMemo = (id: string) => {
    setMemos(memos.filter((memo) => memo.id !== id))
  }

  const handleUpdateMemo = (id: string, updates: Partial<Memo>) => {
    setMemos(memos.map((memo) => (memo.id === id ? { ...memo, ...updates } : memo)))
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("ko-KR", {
      month: "short",
      day: "numeric",
    }).format(date)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
                <StickyNote className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">내 메모</h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="메모 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-48 md:w-64 bg-secondary border-0"
                />
              </div>
              <Button
                onClick={() => setIsCreating(true)}
                className="rounded-xl"
                size="sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                새 메모
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Create New Memo */}
        {isCreating && (
          <Card className="mb-6 border-2 border-primary/20 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewMemo({ ...newMemo, color })}
                    className={`w-6 h-6 rounded-full ${color} border-2 transition-transform hover:scale-110 ${
                      newMemo.color === color ? "border-primary ring-2 ring-primary/30" : "border-transparent"
                    }`}
                  />
                ))}
              </div>
              <Input
                type="text"
                placeholder="제목을 입력하세요"
                value={newMemo.title}
                onChange={(e) => setNewMemo({ ...newMemo, title: e.target.value })}
                className="mb-2 border-0 bg-secondary/50 font-medium text-lg"
              />
              <Textarea
                placeholder="내용을 입력하세요..."
                value={newMemo.content}
                onChange={(e) => setNewMemo({ ...newMemo, content: e.target.value })}
                className="min-h-24 border-0 bg-secondary/50 resize-none"
              />
              <div className="flex justify-end gap-2 mt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsCreating(false)
                    setNewMemo({ title: "", content: "", color: "bg-amber-100" })
                  }}
                >
                  <X className="w-4 h-4 mr-1" />
                  취소
                </Button>
                <Button size="sm" onClick={handleCreateMemo}>
                  <Check className="w-4 h-4 mr-1" />
                  저장
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Memo Grid */}
        {filteredMemos.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
              <StickyNote className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              {searchQuery ? "검색 결과가 없습니다" : "아직 메모가 없습니다"}
            </p>
            {!searchQuery && (
              <Button
                variant="link"
                onClick={() => setIsCreating(true)}
                className="mt-2"
              >
                첫 메모를 작성해보세요
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMemos.map((memo) => (
              <MemoCard
                key={memo.id}
                memo={memo}
                isEditing={editingId === memo.id}
                onEdit={() => setEditingId(memo.id)}
                onCancelEdit={() => setEditingId(null)}
                onUpdate={handleUpdateMemo}
                onDelete={handleDeleteMemo}
                formatDate={formatDate}
                colorOptions={colorOptions}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

interface MemoCardProps {
  memo: Memo
  isEditing: boolean
  onEdit: () => void
  onCancelEdit: () => void
  onUpdate: (id: string, updates: Partial<Memo>) => void
  onDelete: (id: string) => void
  formatDate: (date: Date) => string
  colorOptions: string[]
}

function MemoCard({
  memo,
  isEditing,
  onEdit,
  onCancelEdit,
  onUpdate,
  onDelete,
  formatDate,
  colorOptions,
}: MemoCardProps) {
  const [editedMemo, setEditedMemo] = useState({
    title: memo.title,
    content: memo.content,
    color: memo.color,
  })

  const handleSave = () => {
    onUpdate(memo.id, editedMemo)
    onCancelEdit()
  }

  if (isEditing) {
    return (
      <Card className={`${editedMemo.color} border-0 shadow-md`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            {colorOptions.map((color) => (
              <button
                key={color}
                onClick={() => setEditedMemo({ ...editedMemo, color })}
                className={`w-5 h-5 rounded-full ${color} border-2 transition-transform hover:scale-110 ${
                  editedMemo.color === color ? "border-foreground/50" : "border-transparent"
                }`}
              />
            ))}
          </div>
          <Input
            type="text"
            value={editedMemo.title}
            onChange={(e) => setEditedMemo({ ...editedMemo, title: e.target.value })}
            className="mb-2 border-0 bg-card/50 font-medium"
          />
          <Textarea
            value={editedMemo.content}
            onChange={(e) => setEditedMemo({ ...editedMemo, content: e.target.value })}
            className="min-h-20 border-0 bg-card/50 resize-none text-sm"
          />
          <div className="flex justify-end gap-2 mt-3">
            <Button variant="ghost" size="sm" onClick={onCancelEdit}>
              <X className="w-4 h-4" />
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Check className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className={`${memo.color} border-0 shadow-md hover:shadow-lg transition-all group cursor-pointer`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground line-clamp-1">{memo.title}</h3>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={(e) => {
                e.stopPropagation()
                onEdit()
              }}
            >
              <Edit3 className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-destructive hover:text-destructive"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(memo.id)
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-foreground/80 whitespace-pre-wrap line-clamp-4 mb-3">
          {memo.content}
        </p>
        <div className="flex items-center gap-1 text-xs text-foreground/60">
          <Calendar className="w-3 h-3" />
          {formatDate(memo.createdAt)}
        </div>
      </CardContent>
    </Card>
  )
}
